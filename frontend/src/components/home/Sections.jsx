import { useId, useState } from 'react';
import { ChevronDownIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { PROGRAMS } from '../../lib/people';
import { Library, Pair, Whiteboard } from '../auth/Rooms';
import { PrivacyPicker } from '../sessions/PrivacyPicker';
import { SessionRow } from '../sessions/SessionRow';
import { EXAMPLES } from './examples';
import { Burst } from './Doodles';
import { Seen } from './Seen';
import { turn } from './turn';

export const Programs = () => (
  <section className="bg-brand-600 text-white">
    <Seen margin="0px" className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-7 md:px-8 lg:flex-row lg:items-center lg:gap-10">
      <h2 className="shrink-0 text-lg font-semibold">Made for students in</h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-1.5">
        {PROGRAMS.map(({ value, name }, index) => (
          <li key={value} className="enter from-below" style={turn(index)}>
            {name}
          </li>
        ))}
      </ul>
    </Seen>
  </section>
);

const STEPS = [
  {
    title: 'Find a session',
    text: 'Look up a subject, a day or a classmate. Popular sessions are on your dashboard.',
    Scene: Library,
    wall: '#FFE0A0',
  },
  {
    title: 'Join it',
    text: 'One tap saves your spot. AcadeMeet reminds you the day before and an hour before.',
    Scene: Pair,
    wall: '#FFD07A',
  },
  {
    title: 'Meet up',
    text: 'Everything is on one page: the place, the people going, and any files the host shared.',
    Scene: Whiteboard,
    wall: '#FFE0A0',
  },
];

export const HowItWorks = () => (
  <section id="how" className="scroll-mt-20 bg-surface">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
      <Seen>
        <h2 className="enter from-left relative text-3xl font-bold tracking-tight lg:text-4xl">
          <Burst />
          Three steps to a study group.
        </h2>
        <p className="enter from-left mt-4 max-w-md text-lg text-ink-soft" style={turn(2)}>
          No group chat to set up, and nobody has to do all the planning.
        </p>
      </Seen>
      <Seen as="ol" className="grid gap-8 sm:grid-cols-3">
        {STEPS.map(({ title, text, Scene, wall }, index) => (
          <li key={title} className="max-sm:flex max-sm:items-center max-sm:gap-5" style={turn(index * 2)}>
            <svg
              viewBox="0 0 131 244"
              className="enter from-big h-52 shrink-0 rounded-full max-sm:h-40 sm:mb-5"
              style={{ background: wall }}
              aria-hidden
            >
              <Scene />
            </svg>
            <div className="enter from-below is-after">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-1.5 text-ink-soft">{text}</p>
            </div>
          </li>
        ))}
      </Seen>
    </div>
  </section>
);

/** The real picker and the real row, so what it shows is what the app does. */
export const Hosting = () => {
  const [privacy, setPrivacy] = useState('PUBLIC');
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <Seen className="max-w-2xl">
        <h2 className="enter from-left relative text-3xl font-bold tracking-tight lg:text-4xl">
          <Burst />
          Hosting? You decide who joins.
        </h2>
        <p className="enter from-left mt-4 text-lg text-ink-soft" style={turn(2)}>
          Pick a subject, a time and a place, and how many can come. Then open it to everyone, or lock it with a password.
        </p>
      </Seen>
      <Seen className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
        <div className="enter from-left">
          <PrivacyPicker value={privacy} onChange={setPrivacy} />
        </div>
        <div className="enter from-right" style={turn(3)} aria-live="polite">
          <p className="mb-1.5 text-sm font-semibold">What other students see</p>
          <ul className="rounded-lg border border-line bg-surface">
            <SessionRow session={{ ...EXAMPLES.structures, sessionPrivacy: privacy }} linked={false} />
          </ul>
        </div>
      </Seen>
    </section>
  );
};

const QUESTIONS = [
  ['Do I have to host?', 'No. You can join sessions other students host and never run one yourself.'],
  [
    'Who can see my session?',
    'If it is public, any student with an account can see the details and join. If it is private, they see the title and date, and need the password for the rest.',
  ],
  ["What if I can't make it?", 'Open the session and leave it. Your spot goes back to someone else.'],
  ['Can we meet online?', 'Yes. Put the meeting link as the place, and it becomes a link people can open.'],
  ['Can I share notes?', 'Yes. Hosts can attach files to a session, and anyone who can open the session can download them.'],
];

const Question = ({ question, answer, order }) => {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = useId();
  return (
    <div className="enter from-left" style={turn(order)}>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={() => setIsOpen(!isOpen)}
          className="home-question"
        >
          {question}
          <span className="enter from-right is-after shrink-0">
            <span className="home-question-mark">
              <ChevronDownIcon className="h-5 w-5" aria-hidden />
            </span>
          </span>
        </button>
      </h3>
      <div id={answerId} className={cn('home-answer', isOpen && 'is-open')}>
        <div>
          <p className="max-w-xl pb-6 text-ink-soft">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export const Questions = () => (
  <section id="questions" className="scroll-mt-20 bg-surface">
    <Seen className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-14 md:px-8 md:py-24">
      <div>
        <h2 className="enter from-left relative text-3xl font-bold tracking-tight lg:text-4xl">
          <Burst />
          Good questions.
        </h2>
        <p className="enter from-left mt-4 text-lg text-ink-soft" style={turn(2)}>
          The short version of how AcadeMeet works.
        </p>
      </div>
      <div className="divide-y divide-line border-y border-line">
        {QUESTIONS.map(([question, answer], index) => (
          <Question key={question} question={question} answer={answer} order={3 + index * 1.5} />
        ))}
      </div>
    </Seen>
  </section>
);
