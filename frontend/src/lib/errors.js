/**
 * Turn an API error into something worth showing.
 * The backend sends `{ error }`, or `{ errors: { field: message } }` for validation.
 */
export const getErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  const data = error?.response?.data;
  if (data?.errors) return Object.values(data.errors)[0] || fallback;

  const message = data?.error || data?.message;
  if (message) return message.replace(/^An unexpected error occurred:\s*/, '') || fallback;

  if (error && !error.response && error.request) {
    return "We couldn't reach AcadeMeet. Check your connection and try again.";
  }
  return fallback;
};
