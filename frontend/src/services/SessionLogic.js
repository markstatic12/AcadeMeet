import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoBack } from '../hooks/useGoBack';
import { useKeptState } from '../hooks/useKeptState';
import { useLoad } from '../hooks/useLoad';
import { MONTHS, fromISO, monthIndex } from '../lib/dates';
import { getErrorMessage } from '../lib/errors';
import { notify } from '../lib/feedback';
import logger from '../utils/logger';
import { noteService } from './noteService';
import { loadAllSessions } from './sessionLoaders';
import { sessionService } from './SessionService';

const EMPTY_SESSION = {
  title: '',
  month: '',
  day: '',
  year: '',
  startTime: '',
  endTime: '',
  location: '',
  sessionPrivacy: '',
  password: '',
  maxParticipants: '',
  description: '',
  tags: [],
  uploadedNoteFilepaths: [],
};

/** The API sends '2:00 PM'; the form works in '14:00'. */
const to24Hour = (time) => {
  const match = String(time ?? '')
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*([AaPp][Mm])?$/);
  if (!match) return time || '';
  let hour = parseInt(match[1], 10);
  const meridiem = match[3]?.toUpperCase();
  if (meridiem === 'PM' && hour < 12) hour += 12;
  if (meridiem === 'AM' && hour === 12) hour = 0;
  return `${String(hour).padStart(2, '0')}:${match[2]}`;
};

const minutesOf = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

/**
 * Returns `{ field: message }`. `passwordRequired` is false when editing a session
 * that is already private, where an empty password keeps the current one.
 */
const validateSession = (data, { passwordRequired }) => {
  const errors = {};
  const isBlank = (value) => !value || String(value).trim() === '';
  const { title, month, day, year, startTime, endTime, location, maxParticipants, password, description } = data;

  if (isBlank(title)) errors.title = 'Give your session a title.';
  else if (title.length < 3) errors.title = 'Use at least 3 characters.';
  else if (title.length > 100) errors.title = 'Keep the title under 100 characters.';

  const hasDate = !isBlank(month) && !isBlank(day) && !isBlank(year);
  if (!hasDate) errors.date = 'Pick a date.';
  if (isBlank(startTime)) errors.startTime = 'Pick a start time.';
  if (isBlank(endTime)) errors.endTime = 'Pick an end time.';

  if (hasDate && startTime && monthIndex(month) !== -1) {
    const [hours, minutes] = startTime.split(':').map(Number);
    if (new Date(Number(year), monthIndex(month), Number(day), hours, minutes) < new Date()) {
      errors.startTime = 'This time has already passed. Pick a later one.';
    }
  }
  if (startTime && endTime) {
    const length = minutesOf(endTime) - minutesOf(startTime);
    if (length <= 0) errors.endTime = 'End time must be after the start time.';
    else if (length < 15) errors.endTime = 'Make it at least 15 minutes long.';
  }

  if (isBlank(location)) errors.location = 'Say where to meet, or paste an online link.';
  else if (location.length < 3) errors.location = 'Use at least 3 characters.';

  if (isBlank(data.sessionPrivacy)) errors.sessionPrivacy = 'Choose who can join.';

  if (maxParticipants) {
    const max = parseInt(maxParticipants, 10);
    if (Number.isNaN(max) || max < 1) errors.maxParticipants = 'Enter 1 or more, or leave it empty.';
    if (max > 1000) errors.maxParticipants = 'The most you can set is 1000.';
  }

  if (data.sessionPrivacy === 'PRIVATE' && passwordRequired && isBlank(password)) {
    errors.password = 'Set a password so only the right people can join.';
  } else if (data.sessionPrivacy === 'PRIVATE' && password && password.length < 6) {
    errors.password = 'Use at least 6 characters.';
  }

  if (description && description.length > 5000) errors.description = 'Keep the description under 5000 characters.';
  return errors;
};

/** The steps of the form, and what has to be right before leaving each one. */
export const SESSION_STEPS = [
  { label: 'Topic', title: 'What are you studying?', fields: ['title', 'description'] },
  { label: 'Time', title: 'When and where?', fields: ['date', 'startTime', 'endTime', 'location'] },
  { label: 'People', title: 'Who can join?', fields: ['sessionPrivacy', 'password', 'maxParticipants'] },
  { label: 'Check', title: 'Add notes and check', fields: [] },
];
const LAST_STEP = SESSION_STEPS.length - 1;
const hasErrors = (errors, step) => SESSION_STEPS[step].fields.some((field) => errors[field]);

/**
 * Field values, errors, setters and the current step, shared by the create and edit screens.
 * With a `draftKey`, half-finished answers are still there after looking at another screen.
 */
const useSessionFields = (draftKey = null) => {
  const [sessionData, setSessionData] = useKeptState(draftKey, EMPTY_SESSION);
  const [step, setStep] = useKeptState(draftKey && `${draftKey}-step`, 0);
  const [fieldErrors, setFieldErrors] = useState({});

  const setField = (name, value) => {
    setSessionData((data) => ({ ...data, [name]: value }));
    setFieldErrors((errors) => ({ ...errors, [name]: undefined }));
  };

  /** `iso` is 'YYYY-MM-DD'; the API wants the month name, day and year apart. */
  const setDate = (iso) => {
    const date = fromISO(iso);
    setSessionData((data) => ({
      ...data,
      month: MONTHS[date.getMonth()],
      day: String(date.getDate()),
      year: String(date.getFullYear()),
    }));
    setFieldErrors((errors) => ({ ...errors, date: undefined, startTime: undefined }));
  };

  const addNote = (filepath) =>
    setSessionData((data) => ({ ...data, uploadedNoteFilepaths: [...data.uploadedNoteFilepaths, filepath] }));

  const removeNote = (index) =>
    setSessionData((data) => ({
      ...data,
      uploadedNoteFilepaths: data.uploadedNoteFilepaths.filter((_, i) => i !== index),
    }));

  /** True when the form can be sent; otherwise goes to the first step with a problem. */
  const validate = (options) => {
    const errors = validateSession(sessionData, options);
    setFieldErrors(errors);
    const count = Object.keys(errors).length;
    if (count === 0) return true;
    setStep(SESSION_STEPS.findIndex((_, index) => hasErrors(errors, index)));
    notify.error(count === 1 ? 'One thing needs fixing first.' : `${count} things need fixing first.`);
    return false;
  };

  /** Goes to a step, or no further than the first one before it that still needs something. */
  const goToStep = (target, options) => {
    const errors = validateSession(sessionData, options);
    let reached = Math.min(step, target);
    while (reached < target && !hasErrors(errors, reached)) reached += 1;
    const shown = reached < target ? SESSION_STEPS[reached].fields.filter((field) => errors[field]) : [];
    setFieldErrors(Object.fromEntries(shown.map((field) => [field, errors[field]])));
    setStep(reached);
  };

  return { sessionData, setSessionData, fieldErrors, setField, setDate, addNote, removeNote, validate, step, setStep, goToStep };
};

/** Runs `task` for each item and returns how many failed, so one failure does not stop the rest. */
const countFailures = async (items, task) => {
  let failures = 0;
  for (const item of items) {
    try {
      await task(item);
    } catch (error) {
      failures += 1;
      logger.error('Could not update a note:', error);
    }
  }
  return failures;
};

const warnAboutNotes = (failures) => {
  if (failures > 0) notify.error("Your session is saved, but some notes weren't updated. Edit the session to try again.");
};

export const useSessionForm = () => {
  const navigate = useNavigate();
  const handleBack = useGoBack('/profile');
  const { validate, goToStep, setStep, setSessionData, ...fields } = useSessionFields('session-draft');
  const { sessionData, step } = fields;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const rules = { passwordRequired: true };

  /** Every step but the last only moves on. */
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (step < LAST_STEP) {
      goToStep(step + 1, rules);
      return;
    }
    if (!validate(rules)) return;

    setIsSubmitting(true);
    try {
      const created = await sessionService.createSession(sessionData);
      warnAboutNotes(
        await countFailures(sessionData.uploadedNoteFilepaths, (path) => noteService.linkNoteToSession(path, created.id)),
      );
      notify.success(`“${sessionData.title}” is ready.`);
      setSessionData(EMPTY_SESSION);
      setStep(0);
      navigate(created.id ? `/session/${created.id}` : '/profile', { replace: true });
    } catch (error) {
      logger.error('Could not create session:', error);
      notify.error(getErrorMessage(error, "We couldn't create your session. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    ...fields,
    isLastStep: step === LAST_STEP,
    goToStep: (target) => goToStep(target, rules),
    isSubmitting,
    handleSubmit,
    handleBack,
  };
};

export const useEditSessionForm = (sessionId) => {
  const navigate = useNavigate();
  const handleBack = useGoBack(`/session/${sessionId}`);
  const { validate, setStep, setSessionData, ...fields } = useSessionFields();
  const { sessionData } = fields;
  const [status, setStatus] = useState('loading');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [originalNotes, setOriginalNotes] = useState([]);
  const [wasPrivate, setWasPrivate] = useState(false);

  const loadSession = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await sessionService.getSessionById(sessionId);
      let linkedNotes = [];
      try {
        linkedNotes = await noteService.getLinkedNotes(sessionId);
      } catch (error) {
        logger.warn('Could not load linked notes:', error);
      }

      const sessionPrivacy = data.sessionPrivacy || data.sessionType || '';
      setOriginalNotes(linkedNotes);
      setWasPrivate(sessionPrivacy === 'PRIVATE');
      setSessionData({
        title: data.title || '',
        month: MONTHS[monthIndex(data.month)] ?? '',
        day: data.day || '',
        year: data.year || '',
        startTime: to24Hour(data.startTime),
        endTime: to24Hour(data.endTime),
        location: data.location || '',
        sessionPrivacy,
        password: '',
        maxParticipants: data.maxParticipants || '',
        description: data.description || '',
        tags: data.tags || [],
        uploadedNoteFilepaths: linkedNotes.map((note) => note.filepath).filter((path) => typeof path === 'string'),
      });
      setStatus('ready');
    } catch (error) {
      logger.error('Could not load session:', error);
      setStatus('error');
    }
  }, [sessionId, setSessionData]);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate({ passwordRequired: !wasPrivate })) return;

    setIsSubmitting(true);
    try {
      await sessionService.updateSession(sessionId, sessionData);

      const current = sessionData.uploadedNoteFilepaths;
      const original = originalNotes.map((note) => note.filepath).filter(Boolean);
      const removed = originalNotes.filter((note) => !current.includes(note.filepath));
      const added = current.filter((path) => !original.includes(path));
      const failures =
        (await countFailures(removed, (note) => noteService.deleteNote(note.id))) +
        (await countFailures(added, (path) => noteService.linkNoteToSession(path, sessionId)));

      warnAboutNotes(failures);
      notify.success('Changes saved.');
      navigate(`/session/${sessionId}`);
    } catch (error) {
      logger.error('Could not update session:', error);
      notify.error(getErrorMessage(error, "We couldn't save your changes. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Everything is filled in already, so the steps can be opened in any order and saved from each.
  return {
    ...fields,
    goToStep: setStep,
    status,
    reload: loadSession,
    wasPrivate,
    isSubmitting,
    handleSubmit,
    handleBack,
  };
};

export const useSessionsPage = () => {
  const { data: sessions, status, reload: refetch } = useLoad(loadAllSessions, [], 'sessions');
  return { sessions, status, refetch };
};
