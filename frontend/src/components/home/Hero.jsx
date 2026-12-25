import { DayStreet, Sun } from '../auth/DayStreet';
import { Button } from '../ui/Button';
import { Hop, Underline } from './Doodles';
import { Laptop } from './Laptop';
import { Seen } from './Seen';
import { turn } from './turn';

const Cloud = ({ className, order }) => (
  <div className={className}>
    <svg viewBox="0 0 120 40" className="enter from-right w-full" style={turn(order)}>
      <path d="M14 40a13 13 0 0 1 0-26q3 0 6 1a22 22 0 0 1 40-6a17 17 0 0 1 27 9a11 11 0 0 1 19 22z" fill="#fff" />
    </svg>
  </div>
);

export const Hero = () => (
  <Seen as="section" className="home-hero" margin="0px">
    <div aria-hidden>
      {/* Sets as you scroll away; the page ends at night. */}
      <div className="home-sunset absolute right-[6%] top-24 w-16 md:left-[44%] md:right-auto md:w-20">
        <Sun className="enter from-below w-full" />
      </div>
      <Cloud className="home-cloud absolute left-[4%] top-[17%] w-28 max-md:hidden" order={9} />
      <Cloud className="home-cloud is-near absolute right-[3%] top-[21%] w-36 max-lg:hidden" order={12} />
      <DayStreet />
    </div>
    <div className="relative mx-auto grid max-w-6xl px-5 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8 md:px-8">
      <div className="pt-28 md:self-center md:pb-28 md:pt-24">
        <h1 className="enter from-left text-4xl font-bold tracking-tight lg:text-5xl">
          Find{' '}
          <span className="relative inline-block">
            people
            <Hop className="absolute -top-8 left-full w-20 max-lg:-top-6 max-lg:w-14 max-md:hidden" />
          </span>{' '}
          to{' '}
          <span className="relative inline-block whitespace-nowrap">
            study with.
            <Underline className="home-underline" />
          </span>
        </h1>
        <p className="enter from-left mt-6 max-w-md text-lg text-ink-soft" style={turn(3)}>
          See what classmates are studying, when and where. Join their session, or host your own.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <div className="enter from-left" style={turn(5)}>
            <Button to="/signup" className="hover-fill is-ink h-12 px-7">
              Get started
            </Button>
          </div>
          <div className="enter from-left" style={turn(6)}>
            <a
              href="#how"
              className="hover-fill inline-flex h-12 items-center rounded-full px-5 text-sm font-semibold text-ink transition-colors"
            >
              See how it works
            </a>
          </div>
        </div>
      </div>
      <Laptop />
    </div>
  </Seen>
);
