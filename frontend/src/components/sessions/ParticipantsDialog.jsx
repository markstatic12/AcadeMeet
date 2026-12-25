import { describeStudent } from '../../lib/people';
import { isValidImageUrl } from '../../utils/urlValidator';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { PersonRow } from '../ui/PersonRow';
import { EmptyState } from '../ui/States';

/** Remote pictures are only loaded from hosts we trust. */
const safePicture = (src) => (src?.startsWith('http') && !isValidImageUrl(src) ? null : src);

export const ParticipantsDialog = ({ participants, canRemove, onRemove, onClose }) => (
  <Dialog open={Boolean(participants)} onClose={onClose} title="Who's going" size="sm">
    {participants?.length ? (
      <ul className="-mx-5 -my-5 divide-y divide-line">
        {participants.map((person) => (
          <PersonRow
            key={person.id}
            to={`/user/${person.id}`}
            name={person.name || 'Student'}
            src={safePicture(person.profilePic)}
            detail={describeStudent(person)}
            badge={person.isHost && <Badge tone="brand">Host</Badge>}
            action={
              canRemove &&
              !person.isHost && (
                <Button variant="secondary" size="sm" onClick={() => onRemove(person)}>
                  Remove
                </Button>
              )
            }
          />
        ))}
      </ul>
    ) : (
      <EmptyState cat="nap" title="No one has joined yet" />
    )}
  </Dialog>
);
