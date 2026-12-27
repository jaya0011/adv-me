// One small drawing per service, in the site's colours, standing in for an icon.
// Order matches `services` in data/portfolio.ts.

const paper = "#fffaf5";
const sand = "#e8d3bf";
const taupe = "#b9a995";
const tan = "#9b7655";
const ink = "#29231e";
const plum = "#5a3a7a";

const lift = "transition-transform duration-500 ease-out group-hover:-translate-y-1";

const bar = (x: number, y: number, width: number, fill: string, height = 3) => <rect x={x} y={y} width={width} height={height} rx={height / 2} fill={fill} />;

// a small browser window filling most of the square
const pane = (
  <>
    <rect x="7" y="11" width="50" height="42" rx="6" fill={paper} stroke={taupe} strokeOpacity="0.6" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={13 + i * 5} cy="17" r="1.5" fill={i === 0 ? plum : taupe} />
    ))}
  </>
);

const scenes = [
  // websites: a page with a headline, a button and a picture
  <>
    {pane}
    {bar(12, 25, 20, ink, 4)}
    {bar(12, 31.5, 15, ink, 4)}
    {bar(12, 38, 18, taupe, 2.5)}
    <rect x="12" y="43.5" width="13" height="5.5" rx="2.75" fill={plum} />
    <g className={lift}>
      <rect x="36" y="24" width="16" height="23" rx="3" fill={sand} />
      <circle cx="47" cy="30" r="2.5" fill={paper} />
      <path d="M36 47L42 36L46 42L49 39L52 47Z" fill={tan} />
    </g>
  </>,
  // web apps: a dashboard with a sidebar and a chart
  <>
    {pane}
    <rect x="11" y="23" width="10" height="26" rx="2.5" fill={ink} />
    {bar(13, 27, 6, paper, 2)}
    {bar(13, 32, 6, taupe, 2)}
    {bar(13, 37, 6, taupe, 2)}
    <g className={lift}>
      {[11, 17, 13, 24].map((h, i) => (
        <rect key={i} x={26 + i * 7} y={48 - h} width="4.5" height={h} rx="1.5" fill={i === 3 ? plum : i === 1 ? tan : sand} />
      ))}
    </g>
  </>,
  // mobile: two phones
  <>
    <g transform="rotate(-10 22 34)">
      <rect x="12" y="13" width="21" height="40" rx="5" fill={paper} stroke={taupe} />
      <rect x="15.5" y="19" width="14" height="12" rx="2.5" fill={sand} />
      {bar(15.5, 35, 14, taupe, 2.5)}
      {bar(15.5, 40, 9, taupe, 2.5)}
    </g>
    <g className={lift}>
      <rect x="28" y="8" width="25" height="49" rx="6" fill={ink} />
      <rect x="30" y="10" width="21" height="45" rx="4.5" fill={paper} />
      {bar(36.5, 12, 8, ink, 2)}
      <rect x="33" y="18" width="15" height="12" rx="2.5" fill={plum} />
      {bar(33, 34, 15, ink, 2.5)}
      {bar(33, 39, 10, taupe, 2.5)}
      <rect x="33" y="45" width="15" height="5.5" rx="2.75" fill={tan} />
    </g>
  </>,
  // ecommerce: a shopping bag with a paid tick
  <>
    <path d="M24 23v-4a8 8 0 0 1 16 0v4" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M17 22h30l3 29a3 3 0 0 1-3 3.500H17a3 3 0 0 1-3-3.500Z" fill={tan} />
    <path d="M32 29Q33.5 36.5 41 38Q33.5 39.5 32 47Q30.5 39.5 23 38Q30.5 36.5 32 29Z" fill={paper} />
    <g className={lift}>
      <circle cx="47" cy="20" r="8.500" fill={plum} />
      <path d="M43 20l3 3 5-6" fill="none" stroke={paper} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>,
  // wordpress: a page editor with a block being dragged
  <>
    {pane}
    <rect x="12" y="23" width="40" height="7" rx="2" fill={sand} />
    <rect x="12" y="34" width="17" height="15" rx="2" fill={sand} />
    <g className={lift}>
      <g transform="rotate(8 42 42)">
        <rect x="31" y="33" width="24" height="18" rx="3" fill={ink} />
        <text x="43" y="45.5" textAnchor="middle" fontSize="9" fontWeight="700" fill={paper}>
          PHP
        </text>
      </g>
    </g>
  </>,
  // APIs: two services joined through code
  <>
    <path d="M20 20L32 32L44 44" fill="none" stroke={tan} strokeWidth="2" strokeDasharray="3 3" />
    <rect x="8" y="8" width="20" height="20" rx="5" fill={paper} stroke={taupe} />
    {bar(12.5, 13.5, 11, ink)}
    {bar(12.5, 19, 8, taupe)}
    <path d="M37 41v11c0 2.500 4.5 4.500 10 4.500s10-2 10-4.500V41" fill={sand} />
    <path d="M37 46.5c0 2.500 4.500 4.500 10 4.500s10-2 10-4.500" fill="none" stroke={tan} />
    <ellipse cx="47" cy="41" rx="10" ry="4.500" fill={tan} />
    <g className={lift}>
      <circle cx="32" cy="32" r="12" fill={ink} />
      <path d="M28.500 28l-4 4 4 4M35.500 28l4 4-4 4" fill="none" stroke={paper} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>,
];

export function ServiceScene({ index }: { index: number }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className="size-full">
      {scenes[index]}
    </svg>
  );
}
