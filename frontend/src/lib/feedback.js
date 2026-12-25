/**
 * App-wide messages and confirmations, usable from components, hooks and services.
 * Rendered once by <FeedbackRoot /> in App.jsx.
 */
let state = { toasts: [], dialog: null };
let nextId = 1;
const listeners = new Set();

const update = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
};

export const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getFeedback = () => state;

export const dismissToast = (id) => update({ toasts: state.toasts.filter((t) => t.id !== id) });

const show = (tone, message, { action, duration = action ? 8000 : 5000 } = {}) => {
  const id = nextId++;
  update({ toasts: [...state.toasts.slice(-2), { id, tone, message, action }] });
  setTimeout(() => dismissToast(id), duration);
  return id;
};

/** `action` is an optional `{ label, onClick }`, for example Undo. */
export const notify = {
  success: (message, options) => show('success', message, options),
  error: (message, options) => show('error', message, options),
  info: (message, options) => show('info', message, options),
};

/** Resolves to true if the person confirms, false otherwise. */
export const confirmDialog = ({ title, description, confirmLabel, cancelLabel = 'Cancel', tone = 'default' }) =>
  new Promise((resolve) => {
    state.dialog?.resolve(false);
    update({
      dialog: {
        title,
        description,
        confirmLabel,
        cancelLabel,
        tone,
        resolve: (answer) => {
          update({ dialog: null });
          resolve(answer);
        },
      },
    });
  });
