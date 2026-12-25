/*
 * The logo cat in separate pieces, so it can move. Same drawing as assets/logo.svg:
 * if one changes, change the other.
 */
const C = { ink: '#1D2142', peri: '#7785FF', lilac: '#C9D0FF', amber: '#FFC95C', brand: '#4B57D9' };

const Place = ({ x, y, children }) => <g transform={`translate(${x} ${y}) scale(.19271) translate(-4 -6)`}>{children}</g>;

export const CatHead = ({ x, y }) => (
  <Place x={x} y={y}>
    <path
      d="M30 28Q30 8 47 19L76 41Q100 34 124 41L153 19Q170 8 170 28C173 54 183 76 182 100Q178 158 100 158Q22 158 18 100C17 76 27 54 30 28Z"
      fill={C.peri}
    />
    <path
      d="M43 36L65 52Q50 60 43 74ZM157 36L135 52Q150 60 157 74Z"
      fill={C.lilac}
      stroke={C.lilac}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path d="M100 42v20M84 46v11M116 46v11" stroke={C.brand} strokeWidth="7" strokeLinecap="round" />
    <g className="cat-eyes">
      <circle cx="63" cy="88" r="27" fill={C.amber} />
      <circle cx="137" cy="88" r="27" fill={C.amber} />
      <g className="cat-pupils">
        <ellipse cx="65" cy="88" rx="18.4" ry="20" fill={C.ink} />
        <ellipse cx="135" cy="88" rx="18.4" ry="20" fill={C.ink} />
        <circle cx="69" cy="81" r="6" fill="#fff" />
        <circle cx="143" cy="81" r="6" fill="#fff" />
      </g>
    </g>
  </Place>
);

export const CatBook = ({ x, y }) => (
  <Place x={x} y={y}>
    <path d="M100 188Q64 164 12 170V122Q66 116 100 138Q134 116 188 122V170Q136 164 100 188Z" fill={C.ink} />
    <path d="M96 176Q66 158 22 161V130Q68 127 96 146ZM104 176Q134 158 178 161V130Q132 127 104 146Z" fill="#fff" />
    <path
      d="M36 143q22-1 44 9M36 152q22-1 44 9M164 143q-22-1-44 9M164 152q-22-1-44 9"
      stroke={C.lilac}
      strokeWidth="3.5"
      fill="none"
      strokeLinecap="round"
    />
    <path className="cat-page" d="M104 176Q134 158 178 161V130Q132 127 104 146Z" fill={C.lilac} />
    <ellipse cx="48" cy="123" rx="14" ry="10" fill={C.peri} />
    <ellipse className="cat-right-paw" cx="152" cy="123" rx="14" ry="10" fill={C.peri} />
  </Place>
);

const TAIL = { fill: 'none', stroke: C.peri, strokeWidth: 4.6, strokeLinecap: 'round' };

export const CatTail = () => <path d="M78 34C92 34 99 27 97 17C95.5 9 103 5 106 10" {...TAIL} />;

/** Reaches up beside the head to swat. Out of sight behind the roof the rest of the time. */
export const CatPaw = () => (
  <g className="cat-paw">
    <path d="M77 22V-3" stroke={C.peri} strokeWidth="6.4" strokeLinecap="round" />
    <ellipse cx="77" cy="-2.6" rx="1.7" ry="1.4" fill={C.lilac} />
    <path d="M74.9-4.9v.01M77-5.6v.01M79.100-4.900v.01" stroke={C.lilac} strokeWidth="1.3" strokeLinecap="round" />
  </g>
);

export const Butterfly = () => (
  <g className="butterfly">
    <g transform="scale(1.35)">
      <g className="butterfly-wings">
        <path
          d="M0 .4C-1-3-4.400-4-4.600-1.500C-4.700 0-3 .8 0 .4ZM0 .4C1-3 4.400-4 4.600-1.500C4.700 0 3 .8 0 .4Z"
          fill={C.amber}
        />
        <path
          d="M0 .4C-3 .4-3.400 3-1.900 3.100C-.8 3.100-.2 2 0 .4ZM0 .4C3 .4 3.400 3 1.900 3.100C.8 3.100 .2 2 0 .4Z"
          fill="#FFE0A0"
        />
      </g>
      <path d="M0-1.400V2" stroke="#fff" strokeWidth=".9" strokeLinecap="round" />
    </g>
  </g>
);

/** Eyes and tail above the ground line, on the way past. Draw the ground and hills over it. */
export const SneakingCat = ({ className }) => (
  <g className={className}>
    <g className="cat-step">
      <path d="M-34 90C-24 78-38 68-33 57C-30 50-23 53-25 58" {...TAIL} />
      <CatHead x={-18.5} y={55} />
    </g>
  </g>
);
