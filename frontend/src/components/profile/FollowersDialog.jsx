import { describeStudent } from '../../lib/people';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { PersonRow } from '../ui/PersonRow';
import { EmptyState } from '../ui/States';
import { Tabs } from '../ui/Tabs';

const EMPTY = {
  followers: { title: 'No followers yet', description: 'Students who follow you will show up here.' },
  following: {
    title: "You aren't following anyone yet",
    description: 'Follow classmates from their profile to keep track of them.',
  },
};

export const FollowersDialog = ({ lists, tab, onTabChange, onClose, onRemoveFollower, onUnfollow }) => {
  const people = lists?.[tab] ?? [];

  return (
    <Dialog open={Boolean(lists)} onClose={onClose} title="Your people" size="sm">
      <div className="-mx-5 -my-5">
        <Tabs
          label="Followers and following"
          className="px-4 pb-3"
          value={tab}
          onChange={onTabChange}
          tabs={[
            { id: 'followers', label: 'Followers', count: lists?.followers.length },
            { id: 'following', label: 'Following', count: lists?.following.length },
          ]}
        />
        {people.length === 0 ? (
          <EmptyState cat="nap" {...EMPTY[tab]} />
        ) : (
          <ul className="divide-y divide-line">
            {people.map((person) => (
              <PersonRow
                key={person.id}
                to={`/user/${person.id}`}
                name={person.name || 'Student'}
                src={person.profilePic || person.profileImageUrl}
                detail={describeStudent(person)}
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => (tab === 'followers' ? onRemoveFollower(person) : onUnfollow(person))}
                  >
                    {tab === 'followers' ? 'Remove' : 'Unfollow'}
                  </Button>
                }
              />
            ))}
          </ul>
        )}
      </div>
    </Dialog>
  );
};
