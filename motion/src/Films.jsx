import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const font = "Inter, Segoe UI, sans-serif";

export const ReviewFilm = () => {
  const frame = useCurrentFrame();
  const rows = [
    ["Task", "Did it finish"],
    ["Goal", "Did it stay"],
    ["Handover", "Safe to give"],
  ];

  return (
    <AbsoluteFill style={{ background: "transparent", fontFamily: font }}>
      <svg width="420" height="180" viewBox="0 0 420 180">
        <text x="8" y="22" fill="#0b7ec8" fontSize="12" fontWeight="700" fontFamily={font} letterSpacing="1.2">AGENT REVIEW</text>
        {rows.map((row, i) => {
          const y = 48 + i * 42;
          const on = interpolate(frame, [8 + i * 14, 22 + i * 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <g key={row[0]} opacity={on}>
              <rect x="8" y={y} width="400" height="36" rx="10" fill="#f3f8fd" />
              <circle cx="30" cy={y + 18} r="8" fill="#0b7ec8" />
              <path d={`M${26} ${y + 18} l3 3 l6 -6`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
              <text x="48" y={y + 23} fill="#0a2540" fontSize="15" fontWeight="650" fontFamily={font}>{row[0]}</text>
              <text x="392" y={y + 23} textAnchor="end" fill="#425466" fontSize="13" fontFamily={font}>{row[1]}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const VoiceFilm = () => {
  const frame = useCurrentFrame();
  const bars = Array.from({ length: 26 }, (_, i) => 16 + Math.abs(Math.sin(i * 0.62 + frame * 0.07)) * 48);

  return (
    <AbsoluteFill style={{ background: "transparent", fontFamily: font }}>
      <svg width="420" height="150" viewBox="0 0 420 150">
        {bars.map((h, i) => (
          <rect key={i} x={18 + i * 15} y={62 - h / 2} width="7" height={h} rx="3.5" fill={i % 4 === 0 ? "#635bff" : "#b9d7f2"} />
        ))}
        <text x="70" y="128" textAnchor="middle" fill="#0b7ec8" fontSize="14" fontWeight="700" fontFamily={font}>SST</text>
        <text x="210" y="128" textAnchor="middle" fill="#635bff" fontSize="14" fontWeight="700" fontFamily={font}>LLM</text>
        <text x="350" y="128" textAnchor="middle" fill="#0d8a62" fontSize="14" fontWeight="700" fontFamily={font}>TTS</text>
      </svg>
    </AbsoluteFill>
  );
};

const fade = (frame, start, end) =>
  interpolate(frame, [start, end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const CardFilm = () => {
  const frame = useCurrentFrame();
  const cards = [
    { name: "Cashback", from: "#0c6b45", to: "#27c488", x: 18, mark: "arc" },
    { name: "Rewards", from: "#3a2ec4", to: "#8d7cff", x: 170, mark: "ring" },
    { name: "Savings", from: "#0a3d68", to: "#2aa0e0", x: 322, mark: "band" },
  ];
  const shown = fade(frame, 0, 14);
  const pick = fade(frame, 36, 58);

  return (
    <AbsoluteFill style={{ background: "transparent", fontFamily: font }}>
      <svg width="480" height="220" viewBox="0 0 480 220">
        <defs>
          {cards.map((card) => (
            <linearGradient key={card.name} id={`face-${card.name}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={card.from} />
              <stop offset="1" stopColor={card.to} />
            </linearGradient>
          ))}
        </defs>
        <text x="240" y="20" textAnchor="middle" fill="#635bff" fontSize="12" fontWeight="700" fontFamily={font} letterSpacing="1.5" opacity={shown}>PICKED FOR REWARDS</text>
        {cards.map((card, i) => {
          const chosen = i === 1;
          const y = 36 - (chosen ? pick * 6 : 0);
          const w = 140;
          const h = 88;
          return (
            <g key={card.name} opacity={shown * (chosen ? 1 : 1 - pick * 0.28)}>
              <rect x={card.x} y={y} width={w} height={h} rx="12" fill={`url(#face-${card.name})`} />
              <rect x={card.x + 14} y={y + 16} width="22" height="16" rx="3" fill="#e2b15a" />
              <rect x={card.x + 14} y={y + 21} width="22" height="2" fill="#c9852a" opacity="0.7" />
              <rect x={card.x + 14} y={y + 26} width="22" height="2" fill="#c9852a" opacity="0.7" />
              {card.mark === "arc" ? (
                <path d={`M${card.x + 108} ${y + 18} a 16 16 0 1 1 -8 28`} fill="none" stroke="#fff" strokeWidth="2" opacity="0.55" />
              ) : null}
              {card.mark === "ring" ? (
                <circle cx={card.x + 112} cy={y + 28} r="10" fill="none" stroke="#ffe08a" strokeWidth="2" />
              ) : null}
              {card.mark === "band" ? (
                <rect x={card.x} y={y + 44} width={w} height="8" fill="#fff" opacity="0.22" />
              ) : null}
              <text x={card.x + 14} y={y + 74} fill="#fff" fontSize="13" fontWeight="700" fontFamily={font}>{card.name}</text>
              <rect x={card.x} y={y} width={w} height={h} rx="12" fill="none" stroke={chosen ? "#e2b15a" : "transparent"} strokeWidth="2.5" opacity={chosen ? pick : 0} />
              {chosen ? (
                <text x={card.x + w / 2} y={y + h + 22} textAnchor="middle" fill="#635bff" fontSize="12" fontWeight="700" fontFamily={font} opacity={pick}>This one</text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const CodeFilm = () => {
  const frame = useCurrentFrame();
  const stuck = fade(frame, 36, 52);
  const hint = fade(frame, 88, 104);
  const retry = fade(frame, 148, 166);

  return (
    <AbsoluteFill style={{ background: "transparent", fontFamily: font }}>
      <svg width="480" height="210" viewBox="0 0 480 210">
        <rect x="20" y="16" width="440" height="178" rx="16" fill="#0c1b33" />
        <text x="40" y="52" fill="#8ea0b8" fontSize="15" fontFamily="ui-monospace, Menlo, Consolas, monospace">function step(n) {"{"}</text>
        <text x="56" y="86" fill="#f0b4ae" fontSize="15" fontFamily="ui-monospace, Menlo, Consolas, monospace" opacity={1 - retry}>return step(n)</text>
        <text x="56" y="86" fill="#8ee0c2" fontSize="15" fontFamily="ui-monospace, Menlo, Consolas, monospace" opacity={retry}>return step(n - 1)</text>
        <text x="40" y="120" fill="#8ea0b8" fontSize="15" fontFamily="ui-monospace, Menlo, Consolas, monospace">{"}"}</text>
        <text x="40" y="164" fill="#f0b4ae" fontSize="14" fontWeight="700" fontFamily={font} opacity={stuck * (1 - hint)}>Stuck</text>
        <text x="40" y="158" fill="#c9c2ff" fontSize="13" fontWeight="700" fontFamily={font} opacity={hint * (1 - retry)}>Hint</text>
        <text x="40" y="178" fill="#d7e2f2" fontSize="13" fontFamily={font} opacity={hint * (1 - retry)}>Take the smaller step.</text>
        <text x="40" y="164" fill="#8ee0c2" fontSize="14" fontWeight="700" fontFamily={font} opacity={retry}>Retry</text>
      </svg>
    </AbsoluteFill>
  );
};
