import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { AuthLayout } from './components/layout/AuthLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import { FeedbackRoot } from './components/ui/FeedbackRoot';
import { UserProvider } from './context/UserContext';
import CreateSessionPage from './pages/CreateSessionPage';
import DashboardPage from './pages/DashboardPage';
import EditSessionPage from './pages/EditSessionPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';
import PublicProfilePage from './pages/PublicProfilePage';
import SearchPage from './pages/SearchPage';
import SessionsPage from './pages/SessionsPage';
import SessionViewPage from './pages/SessionViewPage';
import SettingsPage from './pages/SettingsPage';
import SignupPage from './pages/SignupPage';

const App = () => (
  <UserProvider>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/sessions" element={<SessionsPage />} />
        <Route path="/session/:sessionId" element={<SessionViewPage />} />
        <Route path="/create-session" element={<CreateSessionPage />} />
        <Route path="/edit-session/:sessionId" element={<EditSessionPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/user/:userId" element={<PublicProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
    <FeedbackRoot />
  </UserProvider>
);

export default App;
