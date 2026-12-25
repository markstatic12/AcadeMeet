import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { SearchFilters } from '../components/search/SearchFilters';
import { SessionList } from '../components/sessions/SessionList';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Panel, SectionHeader } from '../components/ui/Panel';
import { PersonRow } from '../components/ui/PersonRow';
import { EmptyState, ErrorState, ListSkeleton } from '../components/ui/States';
import { Tabs } from '../components/ui/Tabs';
import { useUser } from '../context/UserContext';
import { useKeptState } from '../hooks/useKeptState';
import { useLoad } from '../hooks/useLoad';
import { SearchIcon } from '../icons';
import { describeStudent } from '../lib/people';
import { openCache, readCache } from '../lib/screenCache';
import SearchService from '../services/SearchService';
import { loadAllSessions } from '../services/sessionLoaders';
import logger from '../utils/logger';

const PREVIEW = 5;
const TABS = [
  { id: 'all', label: 'All' },
  { id: 'users', label: 'People' },
  { id: 'session', label: 'Sessions' },
];
const NO_FILTERS = {
  sortBy: 'relevance',
  date: '',
  timeOfDay: 'Any Time',
  privacy: 'All Sessions',
  program: 'All Programs',
  yearLevel: 'All Year Levels',
};

const runSearch = async (query, tab, filters) => {
  const { sortBy } = filters;
  if (tab === 'users') {
    const yearLevel = filters.yearLevel === 'All Year Levels' ? null : parseInt(filters.yearLevel, 10);
    const users = await SearchService.searchUsers(query, { program: filters.program, yearLevel, sortBy });
    return { users: users || [], sessions: [] };
  }
  if (tab === 'session') {
    const { date, timeOfDay, privacy } = filters;
    const sessions = await SearchService.searchSessions(query, { date, timeOfDay, privacy, sortBy });
    return { users: [], sessions: sessions || [] };
  }
  const result = await SearchService.searchAll(query, sortBy);
  return { users: result.users || [], sessions: result.sessions || [] };
};

const NO_RESULTS = { users: [], sessions: [] };

/** The topics on the most sessions right now. */
const findTopics = (sessions) => {
  const counts = new Map();
  sessions.flatMap(({ tags }) => tags ?? []).forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1));
  return [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a)).slice(0, 8);
};

/** Before the first search: what classmates are studying, as places to start. */
const Topics = ({ onPick }) => {
  const { data: sessions } = useLoad(loadAllSessions, [], 'sessions');
  const topics = findTopics(sessions);
  if (topics.length === 0) {
    return (
      <EmptyState
        cat="lens"
        title="What are you studying?"
        description="Search for a topic to find sessions, or a name to find a classmate."
      />
    );
  }
  return (
    <section className="py-4">
      <h2 className="text-lg font-semibold">What are you studying?</h2>
      <p className="mb-4 mt-0.5 text-sm text-ink-soft">These topics have sessions right now.</p>
      <ul className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <li key={topic} className="max-w-full">
            <Button variant="secondary" className="max-w-full" onClick={() => onPick(topic)}>
              <span className="truncate">{topic}</span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
};

const PeopleList = ({ people, currentUserId }) => (
  <Panel className="overflow-hidden">
    <ul className="divide-y divide-line">
      {people.map((person) => (
        <PersonRow
          key={person.id}
          to={`/user/${person.id}`}
          name={person.name}
          src={person.profileImageUrl}
          detail={describeStudent(person)}
          badge={person.id === currentUserId ? <Badge>You</Badge> : person.isFollowing && <Badge tone="brand">Following</Badge>}
        />
      ))}
    </ul>
  </Panel>
);

const ViewAll = ({ count, onClick }) =>
  count > PREVIEW && (
    <Button variant="ghost" size="sm" className="text-brand-600" onClick={onClick}>
      View all {count}
    </Button>
  );

const SearchPage = () => {
  const { currentUser } = useUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const tab = TABS.some(({ id }) => id === searchParams.get('tab')) ? searchParams.get('tab') : 'all';

  const [query, setQuery] = useState(urlQuery);
  const [filters, setFilters] = useKeptState('search-filters', NO_FILTERS);
  const key = `search:${JSON.stringify([tab, query, tab === 'all' ? null : filters])}`;
  const [results, setResults] = useState(() => readCache(key) ?? NO_RESULTS);
  const [status, setStatus] = useState(() => (readCache(key) ? 'ready' : 'idle'));
  const [attempt, setAttempt] = useState(0);
  const writtenQuery = useRef(urlQuery);

  // Searches from the top bar arrive in the address; ones typed here are already on screen.
  useEffect(() => {
    if (urlQuery !== writtenQuery.current) setQuery(urlQuery);
    writtenQuery.current = urlQuery;
  }, [urlQuery]);

  const updateUrl = (nextTab, nextQuery = query) => {
    const params = {};
    if (nextQuery) params.q = nextQuery;
    if (nextTab !== 'all') params.tab = nextTab;
    writtenQuery.current = nextQuery;
    setSearchParams(params, { replace: true });
  };
  const keepInUrl = useRef(updateUrl);
  useEffect(() => {
    keepInUrl.current = updateUrl;
  });

  useEffect(() => {
    if (!query && tab === 'all') {
      setResults(NO_RESULTS);
      setStatus('idle');
      return undefined;
    }
    let cancelled = false;
    const known = readCache(key);
    if (known) setResults(known);
    setStatus(known ? 'ready' : 'loading');
    // Wait for a pause in typing, and ignore answers that arrive too late.
    const timer = setTimeout(async () => {
      // In the address, so that coming back from a result shows the same search.
      keepInUrl.current(tab, query);
      const write = openCache();
      try {
        const next = await runSearch(query, tab, filters);
        write(key, next);
        if (cancelled) return;
        setResults(next);
        setStatus('ready');
      } catch (error) {
        logger.error('Search failed:', error);
        if (!cancelled && !known) setStatus('error');
      }
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, tab, filters, key, attempt]);

  const changeTab = (nextTab) => {
    setFilters(NO_FILTERS);
    setResults(NO_RESULTS);
    updateUrl(nextTab);
  };

  const { users, sessions } = results;
  const isAll = tab === 'all';
  const isEmpty = users.length === 0 && sessions.length === 0;
  const hasFilters = JSON.stringify(filters) !== JSON.stringify(NO_FILTERS);

  return (
    <>
      <PageHeader title="Search" />
      <form
        role="search"
        className="relative mb-5 max-w-2xl"
        onSubmit={(event) => {
          event.preventDefault();
          updateUrl(tab);
        }}
      >
        <SearchIcon className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-ink-faint" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search for sessions or people"
          placeholder="A subject, or a classmate's name"
          className="control h-[3.25rem] pl-12"
        />
      </form>
      <Tabs label="What to search" className="mb-5" tabs={TABS} value={tab} onChange={changeTab} />
      {!isAll && (
        <SearchFilters
          tab={tab}
          filters={filters}
          onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
          onClear={hasFilters ? () => setFilters(NO_FILTERS) : undefined}
        />
      )}

      <div aria-live="polite" aria-busy={status === 'loading'}>
        {status === 'idle' && <Topics onPick={setQuery} />}
        {status === 'loading' && isEmpty && (
          <Panel>
            <ListSkeleton label="Searching" />
          </Panel>
        )}
        {status === 'error' && (
          <Panel>
            <ErrorState
              title="Search didn't work"
              description="Check your connection, then try again."
              onRetry={() => setAttempt((n) => n + 1)}
            />
          </Panel>
        )}
        {status === 'ready' && isEmpty && (
          <EmptyState
            cat="lens"
            title={query ? `Nothing found for “${query}”` : 'Nothing matches these filters'}
            description={hasFilters ? 'Try clearing a filter.' : 'Check the spelling, or try a shorter or more general word.'}
          />
        )}
        {status !== 'error' && !isEmpty && (
          <div className="space-y-8">
            {sessions.length > 0 && (
              <section>
                {isAll && (
                  <SectionHeader
                    title="Sessions"
                    action={<ViewAll count={sessions.length} onClick={() => changeTab('session')} />}
                  />
                )}
                <SessionList
                  sessions={isAll ? sessions.slice(0, PREVIEW) : sessions}
                  rowProps={({ createdBy }) => {
                    const isHost = createdBy?.id === currentUser?.id;
                    return { isHost, showHosting: isHost };
                  }}
                />
              </section>
            )}
            {users.length > 0 && (
              <section>
                {isAll && (
                  <SectionHeader title="People" action={<ViewAll count={users.length} onClick={() => changeTab('users')} />} />
                )}
                <PeopleList people={isAll ? users.slice(0, PREVIEW) : users} currentUserId={currentUser?.id} />
              </section>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default SearchPage;
