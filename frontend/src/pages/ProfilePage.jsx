import { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FollowersDialog } from '../components/profile/FollowersDialog';
import { ProfileHeader } from '../components/profile/ProfileHeader';
import { SessionList } from '../components/sessions/SessionList';
import { Button, IconButton } from '../components/ui/Button';
import { Menu } from '../components/ui/Menu';
import { EmptyState } from '../components/ui/States';
import { Swap } from '../components/ui/Swap';
import { Tabs } from '../components/ui/Tabs';
import { useKeptState } from '../hooks/useKeptState';
import { EditIcon, MoreIcon, PlusIcon, RestoreIcon, TrashIcon } from '../icons';
import { useMySessions, useProfilePage } from '../services/ProfileLogic';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { profile, followLists, openFollowLists, closeFollowLists, removeFollower, unfollow } = useProfilePage();
  const { active, history, trash, trashSession, restoreSession } = useMySessions();
  // The dashboard's numbers link straight to one of the lists.
  const linkedView = useLocation().state?.view;
  const [view, setView] = useKeptState('profile-view', 'active');
  useLayoutEffect(() => {
    if (linkedView) setView(linkedView);
  }, [linkedView, setView]);
  const [followTab, setFollowTab] = useState('followers');

  useEffect(() => {
    document.title = 'Your profile · AcadeMeet';
  }, []);

  if (!profile) return null;

  const views = {
    active: {
      list: active,
      rowProps: (session) => ({
        isHost: true,
        action: (
          <Menu
            trigger={<IconButton icon={MoreIcon} label={`Options for ${session.title}`} />}
            items={[
              { label: 'Edit session', icon: EditIcon, onSelect: () => navigate(`/edit-session/${session.id}`) },
              { label: 'Move to trash', icon: TrashIcon, tone: 'danger', onSelect: () => trashSession(session) },
            ]}
          />
        ),
      }),
      empty: (
        <EmptyState
          cat="calendar"
          title="You haven't hosted a session yet"
          description="Pick a subject, a time and a place. Other students can find it and join."
        />
      ),
    },
    history: {
      list: history,
      rowProps: () => ({ isHost: true }),
      empty: <EmptyState cat="book" title="Nothing finished yet" description="Sessions you've completed will be kept here." />,
    },
    trash: {
      list: trash,
      rowProps: (session) => ({
        isHost: true,
        linked: false,
        action: (
          <Button variant="secondary" size="sm" icon={RestoreIcon} className="mr-2" onClick={() => restoreSession(session)}>
            Restore
          </Button>
        ),
      }),
      empty: (
        <EmptyState cat="box" title="Trash is empty" description="Sessions you move to trash stay here until you restore them." />
      ),
    },
  };
  const { list, rowProps, empty } = views[view];

  return (
    <>
      <ProfileHeader
        profile={profile}
        onShowFollowers={(tab) => {
          setFollowTab(tab);
          openFollowLists();
        }}
        actions={
          <Button variant="secondary" to="/settings" icon={EditIcon}>
            Edit profile
          </Button>
        }
      />
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">Your sessions</h2>
        <Button to="/create-session" icon={PlusIcon}>
          Host a session
        </Button>
      </div>
      <Tabs
        label="Your sessions"
        className="mb-5"
        value={view}
        onChange={setView}
        tabs={[
          { id: 'active', label: 'Hosting', count: active.data.length },
          { id: 'history', label: 'Finished', count: history.data.length },
          { id: 'trash', label: 'Trash', count: trash.data.length },
        ]}
      />
      <Swap id={view}>
        <SessionList sessions={list.data} status={list.status} onRetry={list.reload} rowProps={rowProps} empty={empty} />
      </Swap>
      <FollowersDialog
        lists={followLists}
        tab={followTab}
        onTabChange={setFollowTab}
        onClose={closeFollowLists}
        onRemoveFollower={removeFollower}
        onUnfollow={unfollow}
      />
    </>
  );
};

export default ProfilePage;
