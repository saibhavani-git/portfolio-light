import { AbsoluteFill, useCurrentFrame } from "remotion";
import { getLength, getPointAtLength } from "@remotion/paths";

export const WIDTH = 1080;
export const HEIGHT = 420;
export const DURATION = 240;

const PATH = "M 140 230 C 300 100, 440 330, 580 190 S 840 80, 960 210";
const TRAVEL = 40;
const OPEN = 14;
const FLAG_W = 188;
const FLAG_H = 48;

const ONTUNE =
  "M838.128 1438V1111.19L877.589 1433.26C1031.84 1414.36 1173.9 1339.81 1277.08 1223.6C1380.27 1107.39 1437.49 957.51 1438 802.101C1438.51 646.693 1382.28 496.441 1279.86 379.552C1177.45 262.663 1035.89 187.176 881.758 167.26L838.128 504.925V162H761.873V492.357L681.227 171.995L607.279 190.61L696.254 544.058L514.017 228.415L447.979 266.543L622.167 568.245L375.827 321.906L321.906 375.826L568.257 622.176L266.54 447.98L228.413 514.019L530.128 688.214L193.608 598.044L173.872 671.701L510.397 761.873H162V838.127H510.393L173.871 928.298L193.608 1001.95L530.133 911.783L228.413 1085.98L266.541 1152.02L568.257 977.824L321.906 1224.17L375.826 1278.1L622.175 1031.75L447.98 1333.46L514.019 1371.59L688.214 1069.87L598.044 1406.39L671.701 1426.13L761.873 1089.6V1438H838.128ZM827.256 589.064C818.332 587.922 809.235 587.333 800.001 587.333C682.548 587.333 587.334 682.547 587.334 800C587.334 917.453 682.548 1012.67 800.001 1012.67C808.756 1012.67 817.388 1012.14 825.866 1011.11C931.119 998.348 1012.67 908.697 1012.67 800C1012.67 691.782 931.836 602.443 827.256 589.064Z";

const STOPS = [
  { at: 0.2, name: "Ontune AI", logo: "ontune" },
  { at: 0.84, name: "Microsoft", logo: "microsoft" },
];

const marks = STOPS.map((stop, index) => {
  const travelStart = 12 + index * (TRAVEL + OPEN + 12);
  return { ...stop, travelStart, arrive: travelStart + TRAVEL };
});

export const PATH_DURATION = marks[marks.length - 1].arrive + OPEN + 40;

let settled = false;

export const along = (frame) => {
  const p = (frame % DURATION) / DURATION;
  return (Math.sin(p * Math.PI * 2 - Math.PI / 2) + 1) / 2;
};

const ease = (p) => 1 - (1 - p) ** 3;

const ballAt = (frame) => {
  let from = 0;
  for (const mark of marks) {
    if (frame < mark.travelStart) return from;
    if (frame < mark.arrive) {
      const p = (frame - mark.travelStart) / TRAVEL;
      return from + (mark.at - from) * ease(p);
    }
    from = mark.at;
  }
  return marks[marks.length - 1].at;
};

const opened = (frame, mark) => {
  if (frame < mark.arrive) return 0;
  return Math.min(1, (frame - mark.arrive) / OPEN);
};

const MicrosoftMark = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) scale(1.05)`}>
    <rect fill="#f25022" x="1" y="1" width="10" height="10" />
    <rect fill="#7fba00" x="12" y="1" width="10" height="10" />
    <rect fill="#00a4ef" x="1" y="12" width="10" height="10" />
    <rect fill="#ffb900" x="12" y="12" width="10" height="10" />
  </g>
);

const Flag = ({ x, y, name, logo, amount }) => {
  const top = y - 20 - FLAG_H;
  const cloth = `M ${x} ${top} H ${x + FLAG_W - 16} L ${x + FLAG_W - 30} ${top + FLAG_H / 2} L ${x + FLAG_W - 16} ${top + FLAG_H} H ${x} Z`;
  return (
    <g opacity={amount} transform={`translate(0 ${(1 - amount) * 10})`}>
      <line x1={x} y1={y - 8} x2={x} y2={top + 2} stroke="#243044" strokeWidth="2.5" strokeLinecap="round" />
      <path d={cloth} fill="#fff" stroke="#d7dee7" strokeWidth="1.5" filter="url(#flag-shadow)" />
      {logo === "ontune" ? (
        <svg x={x + 12} y={top + 11} width="26" height="26" viewBox="150 150 1300 1300">
          <path fill="#111" fillRule="evenodd" d={ONTUNE} />
        </svg>
      ) : (
        <MicrosoftMark x={x + 12} y={top + 12} />
      )}
      <text
        x={x + 48}
        y={top + 30}
        fill="#0a2540"
        fontSize="16"
        fontWeight="700"
        fontFamily="Inter, Segoe UI, sans-serif"
      >
        {name}
      </text>
    </g>
  );
};

export const PathFilm = () => {
  const live = useCurrentFrame();
  if (live >= PATH_DURATION - 1) settled = true;
  const frame = settled ? PATH_DURATION - 1 : live;
  const length = getLength(PATH);
  const head = getPointAtLength(PATH, length * ballAt(frame));

  return (
    <AbsoluteFill style={{ background: "transparent", fontFamily: "Inter, Segoe UI, sans-serif" }}>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <defs>
          <linearGradient id="path-light" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#635bff" />
            <stop offset="0.5" stopColor="#2f9eed" />
            <stop offset="1" stopColor="#e2b15a" />
          </linearGradient>
          <filter id="flag-shadow" x="-10%" y="-20%" width="130%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#0a2540" floodOpacity="0.14" />
          </filter>
        </defs>
        <circle cx="200" cy="120" r="72" fill="#635bff" opacity="0.08" />
        <circle cx="620" cy="280" r="90" fill="#0b7ec8" opacity="0.08" />
        <circle cx="900" cy="130" r="64" fill="#e2b15a" opacity="0.16" />
        <path d={PATH} fill="none" stroke="url(#path-light)" strokeWidth="14" strokeLinecap="round" opacity="0.22" />
        <path d={PATH} fill="none" stroke="url(#path-light)" strokeWidth="3" strokeLinecap="round" />
        {marks.map((mark) => {
          const point = getPointAtLength(PATH, length * mark.at);
          return <circle key={mark.name} cx={point.x} cy={point.y} r="7" fill="#fff" stroke="#0a2540" strokeWidth="2" />;
        })}
        <circle cx={head.x} cy={head.y} r="9" fill="#635bff" />
        <circle cx={head.x} cy={head.y} r="3.5" fill="#fff" />
        {marks.map((mark) => {
          const point = getPointAtLength(PATH, length * mark.at);
          return (
            <Flag
              key={mark.name}
              x={point.x}
              y={point.y}
              name={mark.name}
              logo={mark.logo}
              amount={opened(frame, mark)}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
