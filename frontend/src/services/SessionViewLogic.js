import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { getErrorMessage } from '../lib/errors';
import { confirmDialog, notify } from '../lib/feedback';
import { openCache, readCache } from '../lib/screenCache';
import { isPrivate } from '../lib/sessions';
import logger from '../utils/logger';
import { sessionService } from './SessionService';

const explainJoinError = (error) => {
  const message = getErrorMessage(error, "We couldn't add you to this session. Please try again.");
  if (/password/i.test(message)) return "That password isn't right. Check with the host and try again.";
  if (/full/i.test(message)) return "This session is full, so you can't join right now.";
  return message;
};

/**
 * Ask, then move a session to trash, with Undo. Resolves to true if it was trashed.
 * `onRestored` runs after Undo.
 */
export const trashSession = async (session, { onRestored } = {}) => {
  const confirmed = await confirmDialog({
    title: 'Move this session to trash?',
    description: `Students won't be able to find or join “${session.title}”. You can restore it from your profile.`,
    confirmLabel: 'Move to trash',
    cancelLabel: 'Keep it',
    tone: 'danger',
  });
  if (!confirmed) return false;

  try {
    await sessionService.updateSessionStatus(session.id, 'TRASH');
    notify.success('Session moved to trash.', {
      action: {
        label: 'Undo',
        onClick: async () => {
          if (await restoreSession(session)) onRestored?.();
        },
      },
    });
    return true;
  } catch (error) {
    logger.error('Could not trash session:', error);
    notify.error(getErrorMessage(error, "We couldn't move it to trash. Please try again."));
    return false;
  }
};

export const restoreSession = async (session) => {
  try {
    await sessionService.updateSessionStatus(session.id, 'ACTIVE');
    notify.success('Session restored.');
    return true;
  } catch (error) {
    logger.error('Could not restore session:', error);
    notify.error(getErrorMessage(error, "We couldn't restore it. Please try again."));
    return false;
  }
};

/** People who joined already gave the password once. */
const isLocked = ({ session, hasJoined }, userId) => isPrivate(session) && session.createdBy?.id !== userId && !hasJoined;

/**
 * Everything the session screen needs. Mount it again for another session. `status` is 'loading', 'ready', 'error', or
 * 'locked' when the session is private and still needs its password.
 */
export const useSessionView = (sessionId) => {
  const navigate = useNavigate();
  const { currentUser } = useUser();
  const userId = currentUser?.id;

  const key = `session:${sessionId}`;
  const [known] = useState(() => readCache(key));
  const [session, setSession] = useState(known?.session ?? null);
  const [status, setStatus] = useState(() => (known ? (isLocked(known, userId) ? 'locked' : 'ready') : 'loading'));
  const [password, setPassword] = useState(null);
  const [isParticipant, setIsParticipant] = useState(known?.hasJoined ?? false);
  const [isBusy, setIsBusy] = useState(false);
  const [participants, setParticipants] = useState(null);
  const isUnlocked = useRef(false);

  const isOwner = Boolean(session && userId && session.createdBy?.id === userId);
  const isFull = Boolean(session?.maxParticipants && (session.currentParticipants || 0) >= session.maxParticipants);
  const isOpen = session?.status === 'ACTIVE' || session?.status === 'SCHEDULED';

  /** Resolves to the session as the server has it now, and whether this student joined it. */
  const fetchSession = useCallback(async () => {
    const write = openCache();
    const [data, hasJoined] = await Promise.all([
      sessionService.getSessionById(sessionId),
      sessionService.isUserParticipant(sessionId).then(
        (result) => result.isParticipant,
        (error) => {
          logger.error('Could not check participation:', error);
          return false;
        },
      ),
    ]);
    const latest = { session: data, hasJoined };
    write(key, latest);
    setSession(data);
    setIsParticipant(hasJoined);
    return latest;
  }, [sessionId, key]);

  const loadSession = useCallback(async () => {
    const isKnown = Boolean(readCache(key));
    if (!isKnown) setStatus('loading');
    try {
      const latest = await fetchSession();
      setStatus(isLocked(latest, userId) && !isUnlocked.current ? 'locked' : 'ready');
    } catch (error) {
      logger.error('Could not load session:', error);
      if (!isKnown) setStatus('error');
    }
  }, [key, userId, fetchSession]);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  /** Update counts and membership without replacing the screen with a loading state. */
  const refresh = async () => {
    try {
      await fetchSession();
    } catch (error) {
      logger.error('Could not refresh session:', error);
    }
  };

  /** Resolves to an error message, or null when the password was right. */
  const unlock = async (value) => {
    try {
      await sessionService.validateSessionPassword(sessionId, value);
      setPassword(value);
      isUnlocked.current = true;
      await refresh();
      setStatus('ready');
      return null;
    } catch (error) {
      logger.error('Could not unlock session:', error);
      return explainJoinError(error);
    }
  };

  const join = async () => {
    setIsBusy(true);
    try {
      await sessionService.joinSession(sessionId, isPrivate(session) ? password : null);
      setIsParticipant(true);
      notify.success(`You're in. We'll remind you before “${session.title}” starts.`);
      await refresh();
    } catch (error) {
      logger.error('Could not join session:', error);
      notify.error(explainJoinError(error));
    } finally {
      setIsBusy(false);
    }
  };

  const leave = async () => {
    const isActive = session.status === 'ACTIVE';
    const confirmed = await confirmDialog({
      title: 'Leave this session?',
      description: isActive
        ? 'It is happening right now. You can join again if there is still room.'
        : "You'll stop getting reminders, and someone else can take your place.",
      confirmLabel: 'Leave session',
      cancelLabel: 'Stay',
      tone: 'danger',
    });
    if (!confirmed) return;

    setIsBusy(true);
    try {
      await (isActive ? sessionService.leaveSession(sessionId) : sessionService.cancelJoinSession(sessionId));
      setIsParticipant(false);
      notify.success(`You left “${session.title}”.`);
      await refresh();
    } catch (error) {
      logger.error('Could not leave session:', error);
      notify.error(getErrorMessage(error, "We couldn't take you off this session. Please try again."));
    } finally {
      setIsBusy(false);
    }
  };

  const trash = async () => {
    if (await trashSession(session)) navigate('/sessions');
  };

  const openParticipants = async () => {
    try {
      setParticipants(await sessionService.getSessionParticipants(sessionId));
    } catch (error) {
      logger.error('Could not load participants:', error);
      notify.error("We couldn't load who's joined. Please try again.");
    }
  };

  const removeParticipant = async (person) => {
    const confirmed = await confirmDialog({
      title: `Remove ${person.name}?`,
      description: "They'll lose their place in this session.",
      confirmLabel: 'Remove',
      tone: 'danger',
    });
    if (!confirmed) return;
    try {
      await sessionService.removeParticipant(sessionId, person.id);
      setParticipants(await sessionService.getSessionParticipants(sessionId));
      await refresh();
      notify.success(`${person.name} was removed.`);
    } catch (error) {
      logger.error('Could not remove participant:', error);
      notify.error(getErrorMessage(error, "We couldn't remove them. Please try again."));
    }
  };

  return {
    session,
    status,
    reload: loadSession,
    isOwner,
    isFull,
    isOpen,
    isParticipant,
    isBusy,
    unlock,
    join,
    leave,
    trash,
    participants,
    openParticipants,
    closeParticipants: () => setParticipants(null),
    removeParticipant,
  };
};
