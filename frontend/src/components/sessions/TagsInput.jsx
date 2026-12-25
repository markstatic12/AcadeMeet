import { useState } from 'react';
import { CloseIcon } from '../../icons';
import { cn } from '../../lib/cn';

/** Type a topic and press Enter or comma to add it. Backspace on empty removes the last one. */
export const TagsInput = ({ tags, onChange, max = 5, id, ...props }) => {
  const [text, setText] = useState('');
  const isFull = tags.length >= max;

  const addTag = () => {
    const tag = text.trim();
    if (tag && !isFull && !tags.includes(tag)) onChange([...tags, tag]);
    setText('');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      addTag();
    } else if (event.key === 'Backspace' && !text && tags.length > 0) {
      onChange(tags.slice(0, -1));
    }
  };

  return (
    <div className="control rounded-xl flex min-h-11 flex-wrap items-center gap-1.5 py-1.5 focus-within:border-brand-600 focus-within:outline focus-within:outline-2 focus-within:outline-brand-200">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex max-w-full items-center rounded-full bg-brand-50 pl-3 text-sm font-semibold text-brand-700"
        >
          <span className="truncate">{tag}</span>
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            onClick={() => onChange(tags.filter((t) => t !== tag))}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-brand-100"
          >
            <CloseIcon className="h-3.5 w-3.5" aria-hidden />
          </button>
        </span>
      ))}
      <input
        id={id}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        disabled={isFull}
        placeholder={tags.length === 0 ? 'Calculus, midterms' : ''}
        className={cn('h-8 min-w-24 flex-1 bg-transparent outline-none', isFull && 'hidden')}
        {...props}
      />
    </div>
  );
};
