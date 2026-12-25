import { useRef } from 'react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

const PhotoField = ({ label, hint, buttonLabel, onPick, className, children }) => {
  const inputRef = useRef(null);
  return (
    <div>
      <p className="mb-1.5 text-sm font-semibold">{label}</p>
      <div className={className}>
        {children}
        <div>
          <Button variant="secondary" size="sm" onClick={() => inputRef.current?.click()}>
            {buttonLabel}
          </Button>
          <p className="mt-1.5 text-sm text-ink-faint">{hint}</p>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        aria-label={label}
        onChange={(event) => {
          onPick(event.target.files?.[0]);
          event.target.value = '';
        }}
      />
    </div>
  );
};

export const PhotoFields = ({ name, profilePic, coverImage, onPick }) => (
  <>
    <PhotoField
      label="Profile photo"
      hint="A square picture works best. Up to 5 MB."
      buttonLabel={profilePic ? 'Change photo' : 'Add a photo'}
      onPick={(file) => onPick('profilePic', file)}
      className="flex items-center gap-5"
    >
      <Avatar src={profilePic} name={name} size="lg" />
    </PhotoField>
    <PhotoField
      label="Cover image"
      hint="Wide pictures work best, about 1200 by 400. Up to 5 MB."
      buttonLabel={coverImage ? 'Change cover' : 'Add a cover'}
      onPick={(file) => onPick('coverImage', file)}
      className="space-y-3"
    >
      {coverImage ? (
        <img src={coverImage} alt="" className="h-24 w-full rounded-lg object-cover" />
      ) : (
        <p className="flex h-20 items-center justify-center rounded-lg border border-dashed border-control text-sm text-ink-faint">
          No cover yet
        </p>
      )}
    </PhotoField>
  </>
);
