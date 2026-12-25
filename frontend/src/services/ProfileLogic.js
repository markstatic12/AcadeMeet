import { useCallback, useState } from 'react';
import { useUser } from '../context/UserContext';
import { useLoad } from '../hooks/useLoad';
import { getErrorMessage } from '../lib/errors';
import { confirmDialog, notify } from '../lib/feedback';
import { sortBySoonest } from '../lib/sessions';
import logger from '../utils/logger';
import api from './apiClient';
import { sessionService } from './SessionService';
import { asList, loadFinishedSessions } from './sessionLoaders';
import { restoreSession, trashSession } from './SessionViewLogic';

/** Shape the API's user into what the profile screens show. */
export const toProfile = (data) => ({
  id: data.id,
  name: data.name || 'Student',
  program: data.program || '',
  yearLevel: data.yearLevel || null,
  bio: data.bio || '',
  profilePic: data.profilePic || data.profileImageUrl || null,
  coverImage: data.coverImage || data.coverImageUrl || null,
  followers: data.followers || 0,
  following: data.following || 0,
});

export const loadMyProfile = async () => toProfile((await api.get('/users/me')).data);

const loadFollowLists = async (userId) => {
  const [followers, following] = await Promise.all([
    api.get(`/users/${userId}/followers`),
    api.get(`/users/${userId}/following`),
  ]);
  return { followers: asList(followers.data), following: asList(following.data) };
};

export const useProfilePage = () => {
  const { currentUser } = useUser();
  // Start from what we already know so the header does not flash empty.
  const { data: profile, reload } = useLoad(loadMyProfile, currentUser && toProfile(currentUser), 'me');
  const [followLists, setFollowLists] = useState(null);

  const openFollowLists = async () => {
    try {
      setFollowLists(await loadFollowLists(profile.id));
    } catch (error) {
      logger.error('Could not load follow lists:', error);
      notify.error("We couldn't load your followers. Please try again.");
    }
  };

  const change = async (request, fallback) => {
    try {
      await request();
      setFollowLists(await loadFollowLists(profile.id));
      await reload();
    } catch (error) {
      logger.error(fallback, error);
      notify.error(getErrorMessage(error, fallback));
    }
  };

  const removeFollower = async (person) => {
    const confirmed = await confirmDialog({
      title: `Remove ${person.name} as a follower?`,
      description: "They won't be told.",
      confirmLabel: 'Remove follower',
      tone: 'danger',
    });
    if (confirmed) {
      await change(() => api.delete(`/users/me/followers/${person.id}`), "We couldn't remove them. Please try again.");
    }
  };

  const unfollow = (person) =>
    change(() => api.delete(`/users/${person.id}/follow`), "We couldn't unfollow them. Please try again.");

  return {
    profile,
    followLists,
    openFollowLists,
    closeFollowLists: () => setFollowLists(null),
    removeFollower,
    unfollow,
  };
};

const loadActive = async () => sortBySoonest(asList(await sessionService.getUserHostedSessions()));
const loadTrash = async () => asList((await api.get('/sessions/user/me/trash')).data);

/** The signed-in student's own sessions: hosting, finished and trashed. */
export const useMySessions = () => {
  const active = useLoad(loadActive, [], 'hosting');
  const history = useLoad(loadFinishedSessions, [], 'finished');
  const trash = useLoad(loadTrash, [], 'trash');
  const refresh = () => Promise.all([active.reload(), trash.reload()]);

  return {
    active,
    history,
    trash,
    trashSession: async (session) => {
      if (await trashSession(session, { onRestored: refresh })) await refresh();
    },
    restoreSession: async (session) => {
      if (await restoreSession(session)) await refresh();
    },
  };
};

/** Another student's profile, their sessions, and whether you follow them. */
export const usePublicProfile = (userId) => {
  const [isBusy, setIsBusy] = useState(false);

  const load = useCallback(async () => {
    const [user, follow] = await Promise.all([
      api.get(`/users/${userId}`),
      api.get(`/users/${userId}/is-following`).catch((error) => {
        logger.error('Could not check follow status:', error);
        return { data: {} };
      }),
    ]);
    return { ...toProfile(user.data), isFollowing: Boolean(follow.data.isFollowing) };
  }, [userId]);

  const loadSessions = useCallback(async () => {
    const sessions = await sessionService.getSessionsByUserId(userId);
    return sortBySoonest(sessions.map((session) => session._raw ?? session));
  }, [userId]);

  const { data: profile, status, reload } = useLoad(load, null, `user:${userId}`);
  const sessions = useLoad(loadSessions, [], `user-sessions:${userId}`);

  const toggleFollow = async () => {
    setIsBusy(true);
    try {
      await (profile.isFollowing ? api.delete(`/users/${userId}/follow`) : api.post(`/users/${userId}/follow`));
      await reload();
    } catch (error) {
      logger.error('Could not change follow:', error);
      notify.error(getErrorMessage(error, "That didn't work. Please try again."));
    } finally {
      setIsBusy(false);
    }
  };

  return { profile, status, reload, sessions, toggleFollow, isBusy };
};
