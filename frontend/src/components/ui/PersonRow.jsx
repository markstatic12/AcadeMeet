import { Link } from 'react-router-dom';
import { Avatar } from './Avatar';

/** A person in a list. Links to their profile when `to` is set. */
export const PersonRow = ({ name, detail, src, to, badge, action }) => (
  <li className="relative flex items-center gap-3 px-4 py-3 sm:px-5">
    <Avatar src={src} name={name} />
    <div className="min-w-0 flex-1">
      <div className="flex items-center gap-2">
        {to ? (
          <Link to={to} className="truncate font-semibold after:absolute after:inset-0 hover:text-brand-600">
            {name}
          </Link>
        ) : (
          <span className="truncate font-semibold">{name}</span>
        )}
        {badge}
      </div>
      {detail && <p className="truncate text-sm text-ink-soft">{detail}</p>}
    </div>
    {action && <div className="relative z-10">{action}</div>}
  </li>
);
