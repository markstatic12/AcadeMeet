import { useNavigate } from 'react-router-dom';

/** Go to the previous screen, or to `fallback` when this one was opened directly. */
export const useGoBack = (fallback) => {
  const navigate = useNavigate();
  return () => (window.history.state?.idx > 0 ? navigate(-1) : navigate(fallback));
};
