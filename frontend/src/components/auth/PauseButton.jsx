import { PauseIcon, PlayIcon } from '../../icons';
import { cn } from '../../lib/cn';

/** Stops the cat and the stars. Set `isDay` where the ground is light. */
export const PauseButton = ({ isPaused, onClick, isDay = false, className }) => {
  const label = isPaused ? 'Play the animation' : 'Pause the animation';
  const Icon = isPaused ? PlayIcon : PauseIcon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        'z-10 flex h-11 w-11 items-center justify-center rounded-full transition-colors',
        isDay ? 'text-ink-soft hover:text-ink' : 'text-brand-200 hover:text-white focus-visible:outline-white',
        className,
      )}
    >
      <Icon className="h-5 w-5" aria-hidden />
    </button>
  );
};
