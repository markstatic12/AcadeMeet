import { useCallback, useRef, useState } from 'react';
import { useLoad } from '../../hooks/useLoad';
import { formatTimeAgo } from '../../lib/dates';
import { getErrorMessage } from '../../lib/errors';
import { notify } from '../../lib/feedback';
import { createComment, createReply, getSessionComments } from '../../services/CommentService';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Textarea } from '../ui/Field';
import { Panel, SectionHeader } from '../ui/Panel';
import { ErrorState } from '../ui/States';

const Comment = ({ comment, onReply, children }) => (
  <div className="flex gap-3">
    <Avatar src={comment.profilePic} name={comment.userName} size="sm" />
    <div className="min-w-0 flex-1">
      <p className="text-sm">
        <span className="font-semibold">{comment.userName}</span>{' '}
        <span className="text-xs text-ink-faint">{formatTimeAgo(comment.createdAt)}</span>
      </p>
      <p className="mt-0.5 whitespace-pre-wrap break-words text-sm">{comment.content}</p>
      <div className="-ml-2 flex gap-1">
        <button
          type="button"
          onClick={onReply}
          className="h-10 rounded-full px-2 text-sm font-semibold text-ink-soft hover:text-brand-600"
        >
          Reply
        </button>
        {children}
      </div>
    </div>
  </div>
);

const Thread = ({ comment, onReply }) => {
  const [open, setOpen] = useState(false);
  const replies = comment.replies ?? [];

  return (
    <li className="px-4 pb-1 pt-4 sm:px-5">
      <Comment comment={comment} onReply={() => onReply(comment.commentId, comment.userName)}>
        {replies.length > 0 && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="h-10 rounded-full px-2 text-sm font-semibold text-brand-600"
          >
            {open ? 'Hide replies' : `Show ${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}`}
          </button>
        )}
      </Comment>
      {open && (
        <div className="ml-11 mt-2 space-y-3">
          {replies.map((reply) => (
            <Comment key={reply.commentId} comment={reply} onReply={() => onReply(comment.commentId, reply.userName)} />
          ))}
        </div>
      )}
    </li>
  );
};

export const SessionComments = ({ sessionId }) => {
  const inputRef = useRef(null);
  const [text, setText] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [posting, setPosting] = useState(false);
  const {
    data: comments,
    status,
    reload,
  } = useLoad(
    useCallback(() => getSessionComments(sessionId), [sessionId]),
    [],
    `comments:${sessionId}`,
  );

  const startReply = (commentId, userName) => {
    setReplyingTo({ commentId, userName });
    setText(`@${userName} `);
    inputRef.current?.focus();
  };

  const cancelReply = () => {
    setReplyingTo(null);
    setText('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    setPosting(true);
    try {
      await (replyingTo ? createReply(sessionId, replyingTo.commentId, text) : createComment(sessionId, text));
      cancelReply();
      await reload();
    } catch (error) {
      notify.error(getErrorMessage(error, "Your comment wasn't posted. Please try again."));
    } finally {
      setPosting(false);
    }
  };

  return (
    <section>
      <SectionHeader title="Comments" />
      <Panel>
        <form onSubmit={handleSubmit} className="space-y-3 p-4 sm:p-5">
          <Textarea
            ref={inputRef}
            rows={2}
            value={text}
            onChange={(event) => setText(event.target.value)}
            aria-label={replyingTo ? `Reply to ${replyingTo.userName}` : 'Add a comment'}
            placeholder="Ask a question or say what you'll bring"
          />
          <div className="flex justify-end gap-2">
            {replyingTo && (
              <Button variant="ghost" size="sm" onClick={cancelReply}>
                Cancel reply
              </Button>
            )}
            <Button type="submit" size="sm" loading={posting} disabled={!text.trim()}>
              {replyingTo ? 'Post reply' : 'Post comment'}
            </Button>
          </div>
        </form>
        <div className="border-t border-line">
          {status === 'error' && <ErrorState title="Comments didn't load" onRetry={reload} />}
          {status !== 'error' && comments.length === 0 && (
            <p className="px-5 py-6 text-sm text-ink-soft">
              {status === 'loading' ? 'Loading comments' : 'No comments yet. Yours can be the first.'}
            </p>
          )}
          {comments.length > 0 && (
            <ul className="divide-y divide-line">
              {comments.map((comment) => (
                <Thread key={comment.commentId} comment={comment} onReply={startReply} />
              ))}
            </ul>
          )}
        </div>
      </Panel>
    </section>
  );
};
