import { useState } from 'react';
import { API_BASE_URL } from '../../services/apiHelper';
import { cn } from '../../lib/cn';

const SIZES = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-24 w-24 text-2xl',
};

const getInitials = (name) =>
  (name || '?')
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

/** Photo, or initials when there is none or it fails to load. */
export const Avatar = ({ src, name, size = 'md', className }) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const url = src?.startsWith('/') ? `${API_BASE_URL.replace(/\/api$/, '')}${src}` : src;
  const classes = cn('shrink-0 rounded-full', SIZES[size], className);

  if (url && url !== failedSrc) {
    return <img src={url} alt="" onError={() => setFailedSrc(url)} className={cn(classes, 'bg-line object-cover')} />;
  }
  return (
    <span
      aria-hidden
      className={cn(classes, 'inline-flex items-center justify-center bg-brand-100 font-semibold text-brand-700')}
    >
      {getInitials(name)}
    </span>
  );
};
