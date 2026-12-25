import { CalendarIcon, HomeIcon, SearchIcon, UserIcon } from '../../icons';

export const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: HomeIcon },
  { label: 'Sessions', to: '/sessions', icon: CalendarIcon, also: ['/session/', '/create-session', '/edit-session/'] },
  { label: 'Search', to: '/search', icon: SearchIcon, also: ['/user/'] },
  { label: 'Profile', to: '/profile', icon: UserIcon },
];

export const isCurrent = ({ to, also = [] }, pathname) => pathname === to || also.some((prefix) => pathname.startsWith(prefix));
