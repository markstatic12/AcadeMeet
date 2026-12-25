import { useCallback, useEffect, useRef, useState } from 'react';
import { useUser } from '../context/UserContext';
import { compressImage } from '../lib/compressImage';
import { getErrorMessage } from '../lib/errors';
import { notify } from '../lib/feedback';
import { readCache, writeCache } from '../lib/screenCache';
import logger from '../utils/logger';
import api from './apiClient';
import { loadMyProfile, toProfile } from './ProfileLogic';

const IMAGE_LIMITS = {
  profilePic: { maxWidth: 800, maxHeight: 800, quality: 0.5 },
  coverImage: { maxWidth: 1200, maxHeight: 400, quality: 0.4 },
};

const toForm = (user) => ({
  name: user?.name || '',
  program: user?.program || '',
  yearLevel: user?.yearLevel ? String(user.yearLevel) : '',
  bio: user?.bio || '',
  profilePic: user?.profilePic || null,
  coverImage: user?.coverImage || null,
});

export const useSettingsPage = () => {
  const { currentUser, refreshUser } = useUser();
  const [form, setForm] = useState(() => toForm(readCache('me') ?? currentUser));
  const [saved, setSaved] = useState(form);
  const [status, setStatus] = useState(() => (readCache('me') ? 'ready' : 'loading'));
  const [saving, setSaving] = useState(false);
  const [nameError, setNameError] = useState(null);
  const isTouched = useRef(false);

  const accept = (user) => {
    const next = toForm(user);
    setForm(next);
    setSaved(next);
  };

  const load = useCallback(async () => {
    const isKnown = Boolean(readCache('me'));
    if (!isKnown) setStatus('loading');
    try {
      const profile = await loadMyProfile();
      writeCache('me', profile);
      // Never replace what someone has started to type.
      if (!isTouched.current) accept(profile);
      setStatus('ready');
    } catch (error) {
      logger.error('Could not load settings:', error);
      if (!isKnown) setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const hasChanges = Object.keys(form).some((key) => form[key] !== saved[key]);

  const setField = (field, value) => {
    isTouched.current = true;
    setForm((current) => ({ ...current, [field]: value }));
    if (field === 'name') setNameError(null);
  };

  const pickImage = async (field, file) => {
    if (!file) return;
    try {
      setField(field, await compressImage(file, IMAGE_LIMITS[field]));
    } catch (error) {
      notify.error(error.message);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setNameError('Enter your name so classmates can recognise you.');
      return;
    }
    setSaving(true);
    try {
      const { data } = await api.put('/users/me', {
        ...form,
        yearLevel: form.yearLevel ? parseInt(form.yearLevel, 10) : null,
      });
      const profile = toProfile(data);
      accept(profile);
      isTouched.current = false;
      writeCache('me', { ...readCache('me'), ...toForm(profile) });
      await refreshUser();
      notify.success('Your profile is up to date.');
    } catch (error) {
      logger.error('Could not save profile:', error);
      notify.error(getErrorMessage(error, "We couldn't save your profile. Please try again."));
    } finally {
      setSaving(false);
    }
  };

  return {
    form,
    status,
    reload: load,
    saving,
    hasChanges,
    nameError,
    setField,
    pickImage,
    handleSubmit,
    handleCancel: () => {
      setForm(saved);
      setNameError(null);
      isTouched.current = false;
    },
  };
};
