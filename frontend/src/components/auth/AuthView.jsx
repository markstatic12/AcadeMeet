import { useEffect, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { useOutletContext } from 'react-router-dom';
import { cn } from '../../lib/cn';

/**
 * One login or signup screen on the card in AuthLayout.
 *
 * `headline` or `preview` is shown in the sky above the house. `lit` is how many rooms have
 * their lights on. `isMidway` hides the login and signup switch once someone has started.
 */
export const AuthView = ({ title, description, headline, preview, lit, isMidway = false, children }) => {
  const { sky, setStage } = useOutletContext();

  useEffect(() => {
    document.title = `${title} · AcadeMeet`;
  }, [title]);

  useLayoutEffect(() => setStage({ lit, isMidway }), [lit, isMidway, setStage]);

  return (
    <>
      {sky &&
        createPortal(
          <div key={title} className="auth-fade">
            {preview ?? (
              <p className="max-w-md text-balance text-3xl font-bold tracking-tight max-md:hidden lg:text-4xl">{headline}</p>
            )}
          </div>,
          sky,
        )}
      <div key={title} className="auth-fade">
        <div>
          <h1 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
          <p className={cn('mt-1 text-ink-soft', isMidway && 'max-md:hidden')}>{description}</p>
        </div>
        <div className="mt-4 md:mt-5">{children}</div>
      </div>
    </>
  );
};
