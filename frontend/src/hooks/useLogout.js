import { useUser } from '../context/UserContext';
import { confirmDialog } from '../lib/feedback';
import { useNightfall } from '../lib/nightfall';

/** Asks first, then signs out and returns to the login page. */
export const useLogout = () => {
  const goTo = useNightfall();
  const { logout } = useUser();

  return async () => {
    const confirmed = await confirmDialog({
      title: 'Log out of AcadeMeet?',
      description: "Your sessions and profile stay as they are. You'll need your password to come back in.",
      confirmLabel: 'Log out',
      cancelLabel: 'Stay logged in',
    });
    if (!confirmed) return;
    await logout();
    // The button that opened the dialog has focus again by now.
    goTo('/login', document.activeElement);
  };
};
