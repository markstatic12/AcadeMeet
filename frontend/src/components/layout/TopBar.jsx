import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { useLogout } from '../../hooks/useLogout';
import { LogoutIcon, SearchIcon, SettingsIcon, UserIcon } from '../../icons';
import { describeStudent } from '../../lib/people';
import { Avatar } from '../ui/Avatar';
import { Menu } from '../ui/Menu';
import { Logo } from './Logo';
import { NotificationsMenu } from './NotificationsMenu';

const TopBarSearch = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [query, setQuery] = useState('');
  // The Search page has its own, larger field.
  if (pathname === '/search') return null;

  const inSessions = pathname === '/sessions';
  const placeholder = inSessions ? 'Search sessions' : 'Search sessions or people';

  const handleSubmit = (event) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    setQuery('');
    navigate(`/search?q=${encodeURIComponent(q)}${inSessions ? '&tab=session' : ''}`);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="relative hidden w-full max-w-sm lg:block">
      <SearchIcon className="pointer-events-none absolute left-4 top-3 h-4 w-4 text-ink-faint" aria-hidden />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label={placeholder}
        placeholder={placeholder}
        className="control h-10 pl-10 text-sm"
      />
    </form>
  );
};

const UserMenu = () => {
  const navigate = useNavigate();
  const logout = useLogout();
  const { currentUser } = useUser();
  if (!currentUser) return null;

  return (
    <Menu
      className="w-60"
      trigger={
        <button
          type="button"
          aria-label="Your account"
          className="flex h-11 min-w-0 items-center gap-3 rounded-full text-sm font-semibold transition-colors hover:bg-brand-100 hover:text-brand-700 sm:pl-4 sm:pr-0.5"
        >
          <span className="max-w-40 truncate max-sm:hidden">{currentUser.name}</span>
          <Avatar src={currentUser.profilePic} name={currentUser.name} />
        </button>
      }
      header={
        <>
          <p className="truncate font-semibold">{currentUser.name}</p>
          <p className="truncate text-sm text-ink-soft">{describeStudent(currentUser) || currentUser.email}</p>
        </>
      }
      items={[
        { label: 'Your profile', icon: UserIcon, onSelect: () => navigate('/profile') },
        { label: 'Settings', icon: SettingsIcon, onSelect: () => navigate('/settings') },
        { label: 'Log out', icon: LogoutIcon, onSelect: logout, fills: true },
      ]}
    />
  );
};

export const TopBar = () => (
  <header className="app-topbar sticky top-0 z-10 bg-canvas">
    <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-8">
      <Link to="/dashboard" className="rounded-full lg:hidden">
        <Logo />
      </Link>
      <TopBarSearch />
      <div className="ml-auto flex items-center gap-2">
        <NotificationsMenu />
        <UserMenu />
      </div>
    </div>
  </header>
);
