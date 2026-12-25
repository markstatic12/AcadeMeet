import { useEffect } from 'react';
import { FindSection } from '../components/home/CampusMap';
import { Classmates } from '../components/home/Classmates';
import { Features } from '../components/home/Features';
import { Hero } from '../components/home/Hero';
import '../components/auth/authStage.css';
import '../components/home/home.css';
import { NightEnding } from '../components/home/NightEnding';
import { Seen } from '../components/home/Seen';
import { turn } from '../components/home/turn';
import { Hosting, HowItWorks, Programs, Questions } from '../components/home/Sections';
import { Logo } from '../components/layout/Logo';
import { Button } from '../components/ui/Button';
import { useNightfallLinks } from '../lib/nightfall';

const LINKS = [
  ['#how', 'How it works'],
  ['#find', 'Find a session'],
  ['#questions', 'Questions'],
];

const HomePage = () => {
  const handleLinks = useNightfallLinks(['/login', '/signup']);

  useEffect(() => {
    document.title = 'AcadeMeet · Find people to study with';
  }, []);

  return (
    <div data-home className="overflow-x-clip" onClickCapture={handleLinks}>
      <Seen as="header" margin="0px" className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          <Logo className="enter from-left" />
          <nav aria-label="On this page" className="flex gap-1 max-lg:hidden">
            {LINKS.map(([href, label], index) => (
              <span key={href} className="enter from-right" style={turn(2 + index)}>
                <a
                  href={href}
                  className="inline-flex h-11 items-center rounded-full px-4 text-sm font-semibold text-ink-soft transition-colors hover:bg-brand-100 hover:text-ink"
                >
                  {label}
                </a>
              </span>
            ))}
          </nav>
          <div className="flex gap-2">
            <div className="enter from-right" style={turn(6)}>
              <Button to="/login" variant="secondary" className="hover-fill">
                Log in
              </Button>
            </div>
            <div className="enter from-right max-sm:hidden" style={turn(7)}>
              <Button to="/signup" className="hover-fill is-ink">
                Sign up
              </Button>
            </div>
          </div>
        </div>
      </Seen>
      <main>
        <Hero />
        <Programs />
        <HowItWorks />
        <FindSection />
        <Classmates />
        <Features />
        <Hosting />
        <Questions />
        <NightEnding />
      </main>
    </div>
  );
};

export default HomePage;
