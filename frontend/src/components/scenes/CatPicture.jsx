import { cn } from '../../lib/cn';
import { CatBook, CatHead } from '../auth/Cat';

const C = {
  ink: '#1D2142',
  peri: '#7785FF',
  lilac: '#C9D0FF',
  amber: '#FFC95C',
  wood: '#C9855A',
  woodDark: '#A8623A',
  brand: '#4B57D9',
  coral: '#F0705A',
};

const Paws = ({ y, spread = 11 }) => (
  <g fill={C.peri}>
    <ellipse cx={18.5 - spread} cy={y} rx="3" ry="2.4" />
    <ellipse cx={18.5 + spread} cy={y} rx="3" ry="2.4" />
  </g>
);

/* What the cat is up to. The head is 37 wide and 30 high; things are drawn in front of it. */
const PROPS = {
  book: () => <CatBook x={0} y={0} />,
  lens: () => (
    <>
      <path d="M33 25L42 35" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="26.3" cy="16.500" r="9.500" fill="#fff" opacity=".28" />
      <circle cx="26.3" cy="16.500" r="9.500" fill="none" stroke={C.ink} strokeWidth="2.2" />
      <ellipse cx="37" cy="29.500" rx="3" ry="2.4" fill={C.peri} />
    </>
  ),
  box: () => (
    <>
      <path d="M-1 24H38V42H-1Z" fill={C.wood} />
      <path d="M-1 24L-6 30H15L18.500 24ZM38 24L43 30H22L18.500 24Z" fill={C.woodDark} />
      <Paws y={24} spread={9} />
    </>
  ),
  lock: () => (
    <>
      <path d="M12.500 30V25.500a6 6 0 0 1 12 0V30" fill="none" stroke={C.ink} strokeWidth="2.4" />
      <rect x="8.500" y="29" width="20" height="14" rx="3" fill={C.amber} />
      <path d="M18.500 34v4" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
      <Paws y={33} spread={11} />
    </>
  ),
  calendar: () => (
    <>
      <rect x="5" y="26" width="27" height="17" rx="2.500" fill="#fff" stroke={C.ink} strokeWidth="1.2" />
      <path d="M5.600 28.500a2 2 0 0 1 2-1.900h21.800a2 2 0 0 1 2 1.900v2.500H5.600Z" fill={C.coral} />
      <path
        d="M10 34.500h2.500M17.200 34.500h2.500M24.400 34.500h2.500M10 39h2.500M24.400 39h2.500"
        stroke={C.lilac}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="18.500" cy="38.700" r="2.500" fill={C.amber} />
      <Paws y={31} spread={14} />
    </>
  ),
  wave: () => (
    <>
      <path d="M37 32L39.5 13.5" stroke={C.peri} strokeWidth="6.5" strokeLinecap="round" />
      <ellipse cx="39.500" cy="14.500" rx="1.700" ry="1.400" fill={C.lilac} />
      <path d="M37.300 12.200v.01M39.700 11.400v.01M42 12.500v.01" stroke={C.lilac} strokeWidth="1.300" strokeLinecap="round" />
      <path
        d="M33.500 6l-1.500-2.500M39.800 5V2M45.500 7.500l2-2.500"
        stroke={C.amber}
        strokeWidth="1.800"
        strokeLinecap="round"
      />
      <path d="M-5 32H45" stroke={C.woodDark} strokeWidth="4.500" strokeLinecap="round" />
      <path d="M14 24.500h9V29a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2Z" fill={C.coral} />
      <path d="M23 25.800h1.200a1.600 1.600 0 0 1 0 3.200H23" fill="none" stroke={C.coral} strokeWidth="1.300" />
      <ellipse cx="6" cy="30.500" rx="3" ry="2.400" fill={C.peri} />
    </>
  ),
  megaphone: () => (
    <g transform="translate(8 10) scale(.8)">
      <path d="M22.500 35.500l1.500 6.500h4l-1-6.500Z" fill={C.ink} />
      <path d="M18 27.500L38 18.500V42.500L18 35.500Z" fill={C.coral} />
      <path d="M18 27.500v8h-2a2.500 2.500 0 0 1-2.500-2.500v-3a2.500 2.500 0 0 1 2.500-2.500Z" fill={C.ink} />
      <ellipse cx="38" cy="30.500" rx="3.200" ry="12" fill={C.amber} />
      <path d="M44 22.500l3-2M45 30.500h3.200M44 38.500l3 2" stroke={C.amber} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="25" cy="37" rx="3.200" ry="2.600" fill={C.peri} />
    </g>
  ),
  graduate: () => (
    <>
      <rect x="3" y="29" width="31" height="9" rx="2" fill="#fff" stroke={C.ink} strokeWidth="1.200" />
      <path d="M16.500 29h4v9h-4Z" fill={C.coral} />
      <path d="M17 38l-2 5 3.500-1.500L22 43l-2-5Z" fill={C.coral} />
      <Paws y={31} spread={11} />
    </>
  ),
  write: () => (
    <>
      <path d="M1 29H36V43H1Z" fill="#fff" stroke={C.ink} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M6 33.5H20M6 38H15" stroke={C.lilac} strokeWidth="2" strokeLinecap="round" />
      <path d="M25 38.500L37.500 26" stroke={C.amber} strokeWidth="4" />
      <path d="M37.500 26l1.800-1.800" stroke={C.coral} strokeWidth="4" />
      <path d="M23.600 37.100l2.800 2.800-4.200 1.400Z" fill={C.ink} />
      <ellipse cx="32" cy="32" rx="3.200" ry="2.600" fill={C.peri} />
      <ellipse cx="4" cy="29.500" rx="3" ry="2.400" fill={C.peri} />
    </>
  ),
  clock: () => (
    <>
      <path d="M12 41.500l-2 2.500M25 41.500l2 2.500" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      <circle cx="18.500" cy="34.500" r="9" fill="#fff" stroke={C.coral} strokeWidth="2.600" />
      <path
        d="M18.500 29.500v5l3.500 2"
        fill="none"
        stroke={C.ink}
        strokeWidth="1.700"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Paws y={33} spread={10.5} />
    </>
  ),
  friends: () => (
    <>
      {[-7.5, 21.5].map((x) => (
        <g key={x} transform={`translate(${x} 7) scale(.74)`}>
          <CatHead x={0} y={0} />
        </g>
      ))}
      <path d="M-9 34H50" stroke={C.woodDark} strokeWidth="4.500" strokeLinecap="round" />
      <path d="M14 29h13v3H14Z" fill={C.coral} />
      <path d="M15.500 26h11v3h-11Z" fill="#1F8A66" />
      {[-3, 8, 33, 44].map((x) => (
        <ellipse key={x} cx={x} cy="32.500" rx="2.600" ry="2" fill={C.peri} />
      ))}
    </>
  ),
  checklist: () => (
    <>
      <rect x="6" y="26.500" width="25" height="18" rx="2.500" fill="#fff" stroke={C.ink} strokeWidth="1.200" />
      <path d="M14 24.500h9v3.500h-9Z" fill={C.amber} />
      <path
        d="M10 33l1.600 1.600 2.800-3.200M10 39.500l1.600 1.600 2.800-3.200"
        fill="none"
        stroke="#1F8A66"
        strokeWidth="1.800"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 33.500h8.500M18 40h6" stroke={C.lilac} strokeWidth="2" strokeLinecap="round" />
      <Paws y={33} spread={13} />
    </>
  ),
  nap: () => (
    <>
      <path d="M-4 27H41V33H-4Z" fill={C.wood} />
      <Paws y={27} spread={12} />
      <g fill="none" stroke={C.brand} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M38 6h4l-4 5h4" />
        <path d="M43.500-3h3l-3 3.800h3" />
      </g>
    </>
  ),
};

/* On the head, so it moves with it. */
const Cap = () => (
  <g transform="translate(0 -4)">
    <path d="M9.500 4v5.500c4.500 3 13.500 3 18 0V4Z" fill={C.ink} />
    <path d="M18.500-4.500L36 2 18.500 8.500 1 2Z" fill={C.ink} />
    <path d="M18.500 2L32.500 3.600V10" fill="none" stroke={C.amber} strokeWidth="1.300" strokeLinejoin="round" />
    <circle cx="32.500" cy="11.300" r="1.800" fill={C.amber} />
  </g>
);

/** The AcadeMeet cat, on cards and on empty, locked and lost screens. `doing` is one of PROPS. */
export const CatPicture = ({ doing = 'book', className }) => {
  const Prop = PROPS[doing];
  return (
    <svg viewBox="-7 -5 55 49" className={cn('cat-picture', doing === 'nap' && 'is-asleep', className)} aria-hidden>
      {doing !== 'friends' && (
        <g className="cat-picture-head">
          <CatHead x={0} y={0} />
          {doing === 'graduate' && <Cap />}
        </g>
      )}
      <Prop />
    </svg>
  );
};
