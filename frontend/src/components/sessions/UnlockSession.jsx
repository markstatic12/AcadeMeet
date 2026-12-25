import { useState } from 'react';
import { CatPicture } from '../scenes/CatPicture';
import { Button } from '../ui/Button';
import { Field, PasswordInput } from '../ui/Field';
import { Panel } from '../ui/Panel';

/** Shown instead of a private session's details until the password is entered. */
export const UnlockSession = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setChecking(true);
    const message = await onUnlock(password);
    // On success this form is replaced by the session.
    if (message) {
      setError(message);
      setChecking(false);
    }
  };

  return (
    <Panel className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:gap-10 sm:p-8">
      <CatPicture doing="lock" className="h-32 shrink-0 sm:ml-6" />
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5">
        <div>
          <h2 className="text-lg font-semibold">This session is private</h2>
          <p className="mt-1 text-sm text-ink-soft">Enter its password to see the time, place and people.</p>
        </div>
        <Field label="Session password" hint="The host can give you this. You can look before you join." error={error}>
          <PasswordInput
            autoFocus
            autoComplete="off"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError(null);
            }}
          />
        </Field>
        <Button type="submit" loading={checking} disabled={!password.trim()} className="w-full">
          View session
        </Button>
      </form>
    </Panel>
  );
};
