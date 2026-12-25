import { cn } from '../../lib/cn';

/** White surface with a hairline border. Do not nest panels. */
export const Panel = ({ as: Tag = 'div', className, children, ...props }) => (
  <Tag className={cn('rounded-lg border border-line bg-surface', className)} {...props}>
    {children}
  </Tag>
);

/** Heading row above a panel or list. */
export const SectionHeader = ({ title, description, action }) => (
  <div className="mb-3 flex items-end justify-between gap-4">
    <div>
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="mt-0.5 text-sm text-ink-soft">{description}</p>}
    </div>
    {action}
  </div>
);
