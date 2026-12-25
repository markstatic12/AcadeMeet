// Students studying, drawn once and used in the study house and on the home page.
const C = {
  ink: '#1D2142',
  wood: '#A8623A',
  woodDark: '#7E4527',
  green: '#1F8A66',
  coral: '#F0705A',
  peri: '#7785FF',
  pale: '#DDE1FF',
};
const SKIN = { fair: '#E8B992', light: '#E2AE85', tan: '#C98A5E', brown: '#8F5A3C', deep: '#7B4A30' };

/* Everything inside a room is drawn on a grid 131 units wide. `y` is the table top. */

export const Person = ({ x, y, skin, shirt, hair, style = 'short' }) => {
  const head = y - 62;
  const body = <path d={`M${x - 24} ${y}v-24q0-20 24-20q24 0 24 20v24z`} fill={shirt} />;
  if (style === 'veil') {
    return (
      <>
        {body}
        <path d={`M${x - 19} ${head + 2}a19 20 0 0 1 38 0q0 16 6 26q-25 12-50 0q6-10 6-26z`} fill={hair} />
        <ellipse cx={x} cy={head + 2} rx="11" ry="12.5" fill={skin} />
      </>
    );
  }
  return (
    <>
      {style === 'long' && <path d={`M${x - 18} ${head}a18 18 0 0 1 36 0v26q0 6-6 6h-24q-6 0-6-6z`} fill={hair} />}
      {style === 'bun' && <circle cx={x + 3} cy={head - 20} r="8" fill={hair} />}
      {body}
      <rect x={x - 6} y={head + 8} width="12" height="14" rx="5" fill={skin} />
      <circle cx={x} cy={head} r="15.5" fill={skin} />
      <path d={`M${x - 17} ${head + 1}a17 18 0 0 1 34 0q-5-9-13-9q-10 3-21 9z`} fill={hair} />
    </>
  );
};

export const Table = ({ y }) => (
  <>
    <path d={`M12 ${y}h7v100h-7zM111 ${y}h7v100h-7z`} fill={C.woodDark} />
    <rect x="-4" y={y} width="139" height="8" fill={C.wood} />
  </>
);

export const Laptop = ({ x, y, color = C.pale }) => (
  <>
    <rect x={x - 19} y={y - 25} width="38" height="25" rx="3" fill={color} />
    <circle cx={x} cy={y - 13} r="3" fill={C.ink} opacity=".35" />
  </>
);

export const OpenBook = ({ x, y }) => (
  <>
    <path d={`M${x} ${y - 3}q-10-8-23-5v-16q14-3 23 5q9-8 23-5v16q-13-3-23 5z`} fill="#fff" />
    <path d={`M${x} ${y - 3}v-16`} stroke={C.ink} strokeWidth="1.5" opacity=".4" />
  </>
);

export const BookStack = ({ x, y }) => (
  <>
    <rect x={x} y={y - 7} width="32" height="7" rx="1.5" fill={C.coral} />
    <rect x={x + 3} y={y - 13} width="27" height="6" rx="1.5" fill={C.peri} />
    <rect x={x + 1} y={y - 19} width="25" height="6" rx="1.5" fill={C.green} />
  </>
);

export const Mug = ({ x, y }) => (
  <>
    <rect x={x} y={y - 12} width="11" height="12" rx="2" fill="#fff" />
    <path d={`M${x + 11} ${y - 9}q6 0 6 4q0 3-6 3`} fill="none" stroke="#fff" strokeWidth="2.4" />
  </>
);

const Lamp = ({ x, y, color = C.ink }) => (
  <>
    <rect x={x - 1.5} width="3" height={y} fill={C.ink} />
    <path d={`M${x - 7} ${y + 14}a7 6 0 0 0 14 0z`} fill="#fff" />
    <path d={`M${x - 20} ${y + 14}a20 18 0 0 1 40 0z`} fill={color} />
  </>
);

export const Plant = ({ x, y }) => (
  <>
    <path d={`M${x} ${y - 14}q-22-6-20-34q18 4 20 26q-2-34 10-44q14 18-2 44q6-16 22-16q-4 22-24 26z`} fill={C.green} />
    <path d={`M${x - 13} ${y - 18}h28l-4 18h-20z`} fill={C.coral} />
  </>
);

/** `books` are [x, width, height, colour]. */
const Shelf = ({ y, books }) => (
  <>
    <rect y={y} width="131" height="5" fill={C.woodDark} />
    {books.map(([x, width, height, color]) => (
      <rect key={x} x={x} y={y - height} width={width} height={height} rx="1" fill={color} />
    ))}
  </>
);

export const Entrance = () => (
  <>
    <Lamp x={65} y={34} />
    <rect y="232" width="131" height="6" fill={C.wood} />
    <path d="M50 238l3-38h22l4 38h-9l-6-26l-5 26z" fill={C.ink} />
    <path d="M48 204v-28q0-14 16-14q16 0 16 14v28z" fill={C.coral} />
    <rect x="38" y="166" width="17" height="32" rx="7" fill={C.green} />
    <circle cx="66" cy="150" r="13" fill={SKIN.tan} />
    <path d="M52 151a14 15 0 0 1 28 0q-6-7-12-7q-8 2-16 7z" fill={C.ink} />
  </>
);

export const Whiteboard = () => (
  <>
    <rect x="18" y="22" width="94" height="62" rx="4" fill="#fff" />
    <path d="M30 34v38h70" stroke={C.ink} strokeWidth="3" fill="none" />
    <path d="M32 68q22-2 30-18t34-18" stroke={C.coral} strokeWidth="4" fill="none" />
    <Person x={34} y={198} skin={SKIN.tan} shirt={C.coral} hair="#3A1D12" style="long" />
    <Person x={96} y={198} skin={SKIN.deep} shirt={C.pale} hair={C.ink} />
    <Table y={198} />
    <BookStack x={49} y={198} />
  </>
);

export const Pair = () => (
  <>
    <Lamp x={65} y={30} />
    <Person x={38} y={160} skin={SKIN.brown} shirt={C.green} hair="#2A1710" />
    <Person x={94} y={160} skin={SKIN.light} shirt={C.ink} hair="#5B2E1C" style="long" />
    <Table y={160} />
    <Laptop x={38} y={160} />
    <BookStack x={80} y={160} />
  </>
);

export const Coffee = () => (
  <>
    <Lamp x={34} y={26} />
    <Lamp x={96} y={26} />
    <Person x={36} y={198} skin={SKIN.brown} shirt={C.peri} hair="#20120C" style="bun" />
    <Person x={95} y={198} skin={SKIN.fair} shirt={C.woodDark} hair={C.ink} />
    <Table y={198} />
    <Laptop x={95} y={198} />
    <Mug x={58} y={198} />
  </>
);

export const Library = () => (
  <>
    <Shelf
      y={92}
      books={[
        [8, 9, 28, C.peri],
        [18.5, 8, 24, C.ink],
        [28, 10, 30, C.coral],
        [39.5, 7, 22, C.green],
        [74, 9, 30, C.green],
        [84.5, 8, 25, C.ink],
        [94, 10, 28, C.wood],
        [105.5, 7, 24, C.peri],
      ]}
    />
    <Person x={65} y={205} skin={SKIN.fair} shirt={C.ink} hair={C.coral} style="veil" />
    <Table y={205} />
    <Laptop x={65} y={205} color="#fff" />
    <Mug x={100} y={205} />
  </>
);

export const PlantRoom = () => (
  <>
    <Lamp x={65} y={70} color={C.peri} />
    <Person x={48} y={205} skin={SKIN.light} shirt={C.green} hair="#1B1220" />
    <Table y={205} />
    <OpenBook x={48} y={205} />
    <Plant x={102} y={205} />
  </>
);

export const Attic = () => (
  <>
    <Shelf
      y={66}
      books={[
        [22, 9, 24, C.green],
        [32.5, 7, 20, C.coral],
        [41, 10, 26, C.ink],
        [80, 8, 22, C.peri],
        [89.5, 9, 25, C.wood],
      ]}
    />
    <Person x={65} y={164} skin={SKIN.tan} shirt={C.peri} hair={C.ink} style="bun" />
    <Table y={164} />
    <OpenBook x={65} y={164} />
    <Mug x={100} y={164} />
  </>
);
