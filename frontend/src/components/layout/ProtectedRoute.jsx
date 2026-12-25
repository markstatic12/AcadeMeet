import { Navigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { SpinnerIcon } from '../../icons';
import { CatPicture } from '../scenes/CatPicture';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useUser();

  if (loading) {
    return (
      <div role="status" className="flex min-h-dvh flex-col items-center justify-center gap-5 font-semibold text-ink-soft">
        <CatPicture className="h-28" />
        <span className="flex items-center gap-3">
          <SpinnerIcon className="h-5 w-5 animate-spin text-brand-600" aria-hidden />
          Opening AcadeMeet
        </span>
      </div>
    );
  }
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
