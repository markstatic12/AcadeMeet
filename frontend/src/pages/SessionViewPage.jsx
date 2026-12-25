import { useLocation, useParams } from 'react-router-dom';
import { ParticipantsDialog } from '../components/sessions/ParticipantsDialog';
import { SessionComments } from '../components/sessions/SessionComments';
import { SessionDetails } from '../components/sessions/SessionDetails';
import { SessionNotes } from '../components/sessions/SessionNotes';
import { SessionHero } from '../components/sessions/SessionHero';
import { UnlockSession } from '../components/sessions/UnlockSession';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Panel, SectionHeader } from '../components/ui/Panel';
import { ErrorState, ListSkeleton } from '../components/ui/States';
import { useGoBack } from '../hooks/useGoBack';
import { EditIcon, TrashIcon } from '../icons';
import { useSessionView } from '../services/SessionViewLogic';

const SessionActions = ({ view, sessionId }) => {
  const { isOpen, isOwner, isParticipant, isFull, isBusy, join, leave, trash } = view;
  if (!isOpen) return null;

  if (isOwner) {
    return (
      <>
        <Button variant="secondary" icon={TrashIcon} onClick={trash}>
          Move to trash
        </Button>
        <Button to={`/edit-session/${sessionId}`} icon={EditIcon}>
          Edit session
        </Button>
      </>
    );
  }
  if (isParticipant) {
    return (
      <Button variant="secondary" loading={isBusy} onClick={leave}>
        Leave session
      </Button>
    );
  }
  return (
    <Button loading={isBusy} disabled={isFull} onClick={join} className="w-full sm:w-auto">
      {isFull ? 'Session is full' : 'Join session'}
    </Button>
  );
};

const SessionView = ({ sessionId }) => {
  const goBack = useGoBack('/sessions');
  // The list this was opened from already knows the title and day.
  const preview = useLocation().state?.preview;
  const view = useSessionView(sessionId);
  const { session, status, isOwner, isParticipant } = view;
  const hero = { session: session ?? preview, onBack: goBack };

  if (status === 'loading' || status === 'error') {
    return (
      <>
        <SessionHero {...hero} />
        <Panel>
          {status === 'loading' ? (
            <ListSkeleton rows={2} label="Loading session" />
          ) : (
            <ErrorState
              title="We couldn't open this session"
              description="It may have been removed, or your connection dropped."
              onRetry={view.reload}
            />
          )}
        </Panel>
      </>
    );
  }
  if (status === 'locked') {
    return (
      <>
        <SessionHero {...hero} />
        <UnlockSession onUnlock={view.unlock} />
      </>
    );
  }

  return (
    <>
      <SessionHero {...hero} isGoing={isParticipant && !isOwner}>
        <SessionActions view={view} sessionId={sessionId} />
      </SessionHero>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <aside className="lg:order-2">
          <SessionDetails session={session} onShowParticipants={view.openParticipants} />
        </aside>
        <div className="min-w-0 space-y-8">
          <section>
            <SectionHeader title="About this session" />
            <p className="max-w-prose whitespace-pre-wrap break-words text-ink-soft">
              {session.description || "The host hasn't added a description yet."}
            </p>
            {session.tags?.length > 0 && (
              <ul aria-label="Topics" className="mt-4 flex flex-wrap gap-2">
                {session.tags.map((tag) => (
                  <li key={tag}>
                    <Badge tone="brand" className="max-w-full whitespace-normal break-all">
                      {tag}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <SessionNotes notes={session.notes} />
          <SessionComments sessionId={sessionId} />
        </div>
      </div>
      <ParticipantsDialog
        participants={view.participants}
        canRemove={isOwner}
        onRemove={view.removeParticipant}
        onClose={view.closeParticipants}
      />
    </>
  );
};

// Keyed so that moving between sessions never shows the previous one.
const SessionViewPage = () => {
  const { sessionId } = useParams();
  return <SessionView key={sessionId} sessionId={sessionId} />;
};

export default SessionViewPage;
