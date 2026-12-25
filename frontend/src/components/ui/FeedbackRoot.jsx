import { useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon, ErrorIcon, InfoIcon, SuccessIcon } from '../../icons';
import { dismissToast, getFeedback, subscribe } from '../../lib/feedback';
import { Button, IconButton } from './Button';
import { Dialog } from './Dialog';

const TONES = {
  success: { icon: SuccessIcon, color: 'text-green-600' },
  error: { icon: ErrorIcon, color: 'text-red-600' },
  info: { icon: InfoIcon, color: 'text-brand-600' },
};

const Toast = ({ id, tone, message, action }) => {
  const { icon: Icon, color } = TONES[tone];
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className="pointer-events-auto flex w-full animate-fade items-center gap-3 rounded-lg border border-line bg-surface py-2 pl-4 pr-2 shadow-pop sm:w-96"
    >
      <Icon className={`h-5 w-5 shrink-0 ${color}`} aria-hidden />
      <p className="min-w-0 flex-1 break-words py-1.5 text-sm">{message}</p>
      {action && (
        <Button
          variant="ghost"
          size="sm"
          className="text-brand-600"
          onClick={() => {
            dismissToast(id);
            action.onClick();
          }}
        >
          {action.label}
        </Button>
      )}
      <IconButton icon={CloseIcon} label="Dismiss" onClick={() => dismissToast(id)} />
    </div>
  );
};

/** Renders the messages and confirmations raised through lib/feedback. Mount once. */
export const FeedbackRoot = () => {
  const { toasts, dialog } = useSyncExternalStore(subscribe, getFeedback);

  return (
    <>
      <Dialog
        open={Boolean(dialog)}
        role="alertdialog"
        size="sm"
        title={dialog?.title}
        description={dialog?.description}
        onClose={() => dialog?.resolve(false)}
        footer={
          dialog && (
            <>
              <Button variant="secondary" onClick={() => dialog.resolve(false)} data-autofocus>
                {dialog.cancelLabel}
              </Button>
              <Button variant={dialog.tone === 'danger' ? 'danger' : 'primary'} onClick={() => dialog.resolve(true)}>
                {dialog.confirmLabel}
              </Button>
            </>
          )
        }
      />
      {createPortal(
        <div className="pointer-events-none fixed inset-x-4 bottom-20 z-50 flex flex-col items-end gap-2 sm:left-auto sm:right-6 lg:bottom-6">
          {toasts.map((toast) => (
            <Toast key={toast.id} {...toast} />
          ))}
        </div>,
        document.body,
      )}
    </>
  );
};
