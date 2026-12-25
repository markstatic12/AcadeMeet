import { PageHeader } from '../components/layout/PageHeader';
import { SessionList } from '../components/sessions/SessionList';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/States';
import { Swap } from '../components/ui/Swap';
import { Tabs } from '../components/ui/Tabs';
import { useUser } from '../context/UserContext';
import { useKeptState } from '../hooks/useKeptState';
import { PlusIcon } from '../icons';
import { useSessionsPage } from '../services/SessionLogic';

const SessionsPage = () => {
  const { currentUser } = useUser();
  const { sessions, status, refetch } = useSessionsPage();
  const [filter, setFilter] = useKeptState('sessions-filter', 'all');

  const active = sessions.filter((s) => s.status === 'ACTIVE');
  const scheduled = sessions.filter((s) => s.status === 'SCHEDULED');
  const visible = { all: sessions, active, scheduled }[filter];

  return (
    <>
      <PageHeader
        title="Sessions"
        description="Study sessions hosted by students like you."
        actions={
          <Button to="/create-session" icon={PlusIcon}>
            Host a session
          </Button>
        }
      />
      <Tabs
        label="Filter sessions"
        className="mb-5"
        value={filter}
        onChange={setFilter}
        tabs={[
          { id: 'all', label: 'All', count: sessions.length },
          { id: 'active', label: 'Happening now', count: active.length },
          { id: 'scheduled', label: 'Coming up', count: scheduled.length },
        ]}
      />
      <Swap id={filter}>
        <SessionList
          sessions={visible}
          status={status}
          onRetry={refetch}
          rowProps={({ createdBy }) => {
            const isHost = createdBy?.id === currentUser?.id;
            return { isHost, showHosting: isHost };
          }}
          empty={
            <EmptyState
              cat={filter === 'active' ? 'nap' : 'calendar'}
              title={filter === 'active' ? 'Nothing is happening right now' : 'No sessions yet'}
              description={
                filter === 'active'
                  ? 'Look at what is coming up, or start one yourself.'
                  : 'Be the first to host one. It only takes a minute.'
              }
            />
          }
        />
      </Swap>
    </>
  );
};

export default SessionsPage;
