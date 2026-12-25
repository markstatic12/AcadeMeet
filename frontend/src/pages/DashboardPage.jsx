import { useEffect } from 'react';
import { Banner } from '../components/dashboard/Banner';
import { CalendarPanel } from '../components/dashboard/CalendarPanel';
import { RemindersPanel } from '../components/dashboard/RemindersPanel';
import { Tallies } from '../components/dashboard/Tallies';
import { SessionCard } from '../components/sessions/SessionCard';
import { SessionList } from '../components/sessions/SessionList';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/Panel';
import { EmptyState } from '../components/ui/States';
import { useUser } from '../context/UserContext';
import { useDashboardPage } from '../services/DashboardLogic';

const DashboardPage = () => {
  const { currentUser } = useUser();
  const { upcoming, popular, counts, allSessions } = useDashboardPage(currentUser?.id);

  useEffect(() => {
    document.title = 'Dashboard · AcadeMeet';
  }, []);

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="min-w-0">
        <Banner name={currentUser?.name?.split(' ')[0]} upcoming={upcoming} />
        <div className="mt-4">
          <Tallies counts={counts} />
        </div>
        <section className="arrives mt-8" style={{ '--order': 5 }}>
          <SectionHeader title="Your sessions" />
          <SessionList
            sessions={upcoming.data}
            status={upcoming.status}
            onRetry={upcoming.reload}
            rowProps={({ isHosting }) => ({ isHost: isHosting, showHosting: isHosting, canSeeDetails: true })}
            empty={
              <EmptyState
                cat="calendar"
                title="No sessions yet"
                description="Sessions you join or host will show up here, soonest first."
                action={
                  <Button variant="secondary" to="/sessions">
                    Browse sessions
                  </Button>
                }
              />
            }
          />
        </section>
        {popular.data.length > 0 && (
          <section className="arrives mt-8" style={{ '--order': 6 }}>
            <SectionHeader title="Popular right now" />
            <ul className="grid gap-4 sm:grid-cols-2">
              {popular.data.map((session) => (
                <SessionCard key={session.id} session={session} isHost={session.createdBy?.id === currentUser?.id} />
              ))}
            </ul>
          </section>
        )}
      </div>
      <aside
        className="arrives grid content-start gap-6 self-start rounded-2xl bg-brand-100 p-4 md:max-xl:grid-cols-2"
        style={{ '--order': 3 }}
      >
        <CalendarPanel sessions={allSessions} userId={currentUser?.id} />
        <RemindersPanel />
      </aside>
    </div>
  );
};

export default DashboardPage;
