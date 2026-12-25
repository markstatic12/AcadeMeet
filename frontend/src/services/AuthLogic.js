import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useNightfall } from '../lib/nightfall';
import { authService } from './authService';

/** Where to go after signing in: the search made on the home page, or the dashboard. */
const useDestination = () => useLocation().state?.from ?? '/dashboard';

// Login Page Logic Hook
export const useLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const goTo = useNightfall();
  const destination = useDestination();
  const { login } = useUser();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const button = e.nativeEvent.submitter ?? e.currentTarget;
    setError('');
    setLoading(true);

    try {
      const response = await authService.login(email, password);
      await login(response);
      goTo(destination, button, { replace: true });
    } catch (err) {
      console.error('Login failed:', err);
      setError(err.message || 'Login failed. Please try again.');
      setLoading(false);
    }
  };

  return {
    email,
    password,
    error,
    loading,
    setEmail,
    setPassword,
    handleSubmit,
  };
};

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const MIN_PASSWORD = 6;

/** What still needs fixing in each signup step, as `{ field: message }`. */
const checkAccount = ({ email, password }) => ({
  ...(!isEmail(email) && { email: 'Enter your email, like name@example.com.' }),
  ...(password.length < MIN_PASSWORD && { password: `Use at least ${MIN_PASSWORD} characters.` }),
});
const checkStudent = ({ name, program, yearLevel }) => ({
  ...(name.trim().length < 2 && { name: 'Enter your name.' }),
  ...(!program && { program: 'Choose your program.' }),
  ...(!yearLevel && { yearLevel: 'Choose your year level.' }),
});

/** Two steps: the login details, then who the student is. Nothing is sent until the end. */
export const useSignupPage = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ email: '', password: '', name: '', program: '', yearLevel: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const goTo = useNightfall();
  const destination = useDestination();
  const { login } = useUser();

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  /** Shows the problems and moves focus to the first one. True when there are none. */
  const passes = (found, formElement) => {
    setErrors(found);
    const isValid = Object.keys(found).length === 0;
    if (!isValid) requestAnimationFrame(() => formElement.querySelector('[aria-invalid="true"]')?.focus());
    return isValid;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const button = event.nativeEvent.submitter ?? event.currentTarget;
    setFormError('');

    if (step === 1) {
      if (passes(checkAccount(form), event.currentTarget)) setStep(2);
      return;
    }
    if (!passes(checkStudent(form), event.currentTarget)) return;

    setLoading(true);
    try {
      const response = await authService.signup(form.name.trim(), form.email.trim(), form.password, form.program, form.yearLevel);
      await login(response);
      goTo(destination, button, { replace: true });
    } catch (err) {
      setLoading(false);
      if (/email/i.test(err.message)) {
        // The email is on the first step, so take them back to it.
        setErrors({
          email: /exist/i.test(err.message) ? 'This email already has an account. Try logging in.' : err.message,
        });
        setStep(1);
      } else {
        setFormError(err.message);
      }
    }
  };

  const answered = 5 - Object.keys({ ...checkAccount(form), ...checkStudent(form) }).length;

  return {
    step,
    form,
    errors,
    formError,
    loading,
    // Two rooms are lit from the start, then one more for each answer.
    lit: 2 + answered,
    setField,
    goBack: () => setStep(1),
    handleSubmit,
  };
};
