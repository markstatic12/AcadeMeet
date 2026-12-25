import { cn } from '../../lib/cn';
import { describeStudent } from '../../lib/people';
import { Avatar } from '../ui/Avatar';

/** Live preview of how someone will appear to other students while they sign up. */
export const StudentCard = ({ name, program, yearLevel }) => (
  <div>
    <p className="mb-1.5 text-sm md:mb-2 text-brand-200">How you'll look to other students</p>
    <div className="flex max-w-sm items-center gap-4 rounded-lg bg-surface px-3 py-2 text-ink md:p-4">
      <Avatar name={name} size="md" />
      <div className="min-w-0">
        <p className={cn('truncate text-lg font-semibold', !name.trim() && 'text-ink-faint')}>{name.trim() || 'Your name'}</p>
        <p className="text-sm text-ink-soft">{describeStudent({ program, yearLevel }) || 'Program and year'}</p>
      </div>
    </div>
  </div>
);
