import { useRef } from 'react';
import { cn } from '../../lib/cn';
import { Panel } from '../ui/Panel';
import { ErrorState, ListSkeleton } from '../ui/States';
import { SessionRow } from './SessionRow';

/**
 * Panel of session rows with loading, error and empty states.
 * `rowProps(session)` returns extra SessionRow props, such as `isHost` or `action`.
 */
export const SessionList = ({ sessions = [], status = 'ready', onRetry, empty, rowProps }) => {
  // Rows only come in one by one when they replace the loading state.
  const waited = useRef(status === 'loading' && sessions.length === 0);
  return (
    <Panel className="overflow-hidden">
      {status === 'loading' && sessions.length === 0 && <ListSkeleton label="Loading sessions" />}
      {status === 'error' && (
        <ErrorState title="These sessions didn't load" description="Check your connection, then try again." onRetry={onRetry} />
      )}
      {status === 'ready' && sessions.length === 0 && empty}
      {status !== 'error' && sessions.length > 0 && (
        <ul className={cn('divide-y divide-line', waited.current && 'swaps-in')}>
          {sessions.map((session) => (
            <SessionRow key={session.id} session={session} {...rowProps?.(session)} />
          ))}
        </ul>
      )}
    </Panel>
  );
};
