import { describeStudent } from '../../lib/people';
import { Avatar } from '../ui/Avatar';
import { Panel } from '../ui/Panel';

const Count = ({ value, label, onClick }) => {
  const content = (
    <>
      <span className="font-semibold tabular-nums text-ink">{value}</span> {label}
    </>
  );
  return onClick ? (
    <button
      type="button"
      onClick={onClick}
      className="h-10 rounded-full text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
    >
      {content}
    </button>
  ) : (
    <span className="text-sm text-ink-soft">{content}</span>
  );
};

/** Who this is, for your own profile and other people's. `actions` sit beside the name. */
export const ProfileHeader = ({ profile, actions, onShowFollowers }) => (
  <Panel as="header" className="mb-6 overflow-hidden !rounded-2xl">
    {profile.coverImage && <img src={profile.coverImage} alt="" className="h-32 w-full object-cover sm:h-40" />}
    <div className="p-5 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Avatar src={profile.profilePic} name={profile.name} size="lg" className="shrink-0" />
        <div className="min-w-0 flex-1 basis-40">
          <h1 className="break-words text-2xl font-bold">{profile.name}</h1>
          {describeStudent(profile) && <p className="mt-0.5 text-ink-soft">{describeStudent(profile)}</p>}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
      {profile.bio && <p className="mt-3 max-w-prose whitespace-pre-wrap break-words">{profile.bio}</p>}
      <div className="mt-3 flex items-center gap-5">
        <Count
          value={profile.followers}
          label={profile.followers === 1 ? 'follower' : 'followers'}
          onClick={onShowFollowers && (() => onShowFollowers('followers'))}
        />
        <Count value={profile.following} label="following" onClick={onShowFollowers && (() => onShowFollowers('following'))} />
      </div>
    </div>
  </Panel>
);
