import mark from '../../assets/logo.svg';
import { cn } from '../../lib/cn';

export const Logo = ({ className }) => (
  <span className={cn('inline-flex items-center gap-2.5', className)}>
    <img src={mark} alt="" className="h-9 w-9" />
    <span className="text-lg font-bold">AcadeMeet</span>
  </span>
);
