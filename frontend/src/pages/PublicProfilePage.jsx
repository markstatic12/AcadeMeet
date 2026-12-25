import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { BackButton, PageHeader } from '../components/layout/PageHeader';
import { ProfileHeader } from '../components/profile/ProfileHeader';
import { SessionList } from '../components/sessions/SessionList';
import { Button } from '../components/ui/Button';
import { Panel, SectionHeader } from '../components/ui/Panel';
import { EmptyState, ErrorState, ListSkeleton } from '../components/ui/States';
import { useUser } from '../context/UserContext';
import { useGoBack } from '../hooks/useGoBack';
import { CheckIcon, PlusIcon } from '../icons';
import { usePublicProfile } from '../services/ProfileLogic';

const PublicProfile = ({ userId }) => {
  const goBack = useGoBack('/search');
  const { profile, status, reload, sessions, toggleFollow, isBusy } = usePublicProfile(userId);

  useEffect(() => {
    if (profile) document.title = `${profile.name} · AcadeMeet`;
  }, [profile]);

  if (!profile) {
    return (
      <>
        <PageHeader title="Student profile" back={{ label: 'Back', onClick: goBack }} />
        <Panel>
          {status === 'error' ? (
            <ErrorState
              title="We couldn't open this profile"
              description="It may not exist any more, or your connection dropped."
              onRetry={reload}
            />
          ) : (
            <ListSkeleton rows={2} label="Loading profile" />
          )}
        </Panel>
      </>
    );
  }

  return (
    <>
      <BackButton onClick={goBack} />
      <ProfileHeader
        profile={profile}
        actions={
          <Button
            variant={profile.isFollowing ? 'secondary' : 'primary'}
            icon={profile.isFollowing ? CheckIcon : PlusIcon}
            loading={isBusy}
            aria-pressed={profile.isFollowing}
            onClick={toggleFollow}
          >
            {profile.isFollowing ? 'Following' : 'Follow'}
          </Button>
        }
      />
      <SectionHeader title="Sessions they host" />
      <SessionList
        sessions={sessions.data}
        status={sessions.status}
        onRetry={sessions.reload}
        rowProps={() => ({ showHost: false })}
        empty={
          <EmptyState
            cat="nap"
            title="No sessions right now"
            description={`When ${profile.name} hosts one, you'll find it here.`}
          />
        }
      />
    </>
  );
};

const PublicProfilePage = () => {
  const { userId } = useParams();
  const { currentUser } = useUser();

  if (currentUser?.id === Number(userId)) return <Navigate to="/profile" replace />;
  // Keyed so that moving between profiles never shows the previous person.
  return <PublicProfile key={userId} userId={userId} />;
};

export default PublicProfilePage;
