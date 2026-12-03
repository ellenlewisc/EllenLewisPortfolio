import { seeded } from "./seeded";

const strings = [
  [[-640, 36], [-320, 146], [0, 30]],
  [[0, 30], [320, 140], [640, 50]],
  [[560, 40], [880, 150], [1200, 36]],
  [[1200, 36], [1520, 142], [1840, 40]],
];

const lanterns = [
  [-420, 80, 38, "#fbe6c8", "#f2a873"],
  [-170, 100, 28, "#f7c6cf", "#e78aa0"],
  [150, 84, 34, "#fbe6c8", "#f2a873"],
  [330, 128, 44, "#fff0d8", "#f4b98a"],
  [470, 98, 26, "#f7c6cf", "#e78aa0"],
  [760, 118, 40, "#fff0d8", "#f2b27c"],
  [940, 120, 30, "#f7c6cf", "#e78aa0"],
  [1090, 70, 36, "#fbe6c8", "#f2a873"],
  [1330, 104, 30, "#f7c6cf", "#e78aa0"],
  [1560, 78, 40, "#fff0d8", "#f2b27c"],
];

const quad = (t, a, b, c) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;

// Drawn at a fixed 1:1 scale and centred, so lanterns never grow into the content on wide screens
export default function NightGarden({ id, className = "" }) {
  const rand = seeded(id.length * 97 + 7);
  const bulbs = strings.flatMap(([a, b, c]) => {
    const out = [];
    for (let t = 0.04; t < 1; t += 0.06) out.push({ x: quad(t, a[0], b[0], c[0]), y: quad(t, a[1], b[1], c[1]) + 5, d: 2 + rand() * 2.5, delay: -rand() * 3 });
    return out;
  });

  return (
    <svg
      viewBox="0 0 1200 320"
      width="1200"
      height="320"
      aria-hidden="true"
      className={`pointer-events-none absolute top-12 left-1/2 h-[320px] w-[1200px] max-w-none -translate-x-1/2 overflow-visible ${className}`}
    >
      <defs>
        <radialGradient id={`${id}-bulb`}>
          <stop offset="0" stopColor="#ffe2a8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffe2a8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
        {lanterns.map(([, , , inner, outer], i) => (
          <radialGradient key={i} id={`${id}-l${i}`}>
            <stop offset="0" stopColor={inner} />
            <stop offset="1" stopColor={outer} />
          </radialGradient>
        ))}
      </defs>

      {strings.map(([a, b, c], i) => (
        <path key={i} d={`M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`} fill="none" stroke="#3d4a34" strokeWidth="1.5" />
      ))}
      {bulbs.map((bulb, i) => (
        <g key={i}>
          <circle cx={bulb.x} cy={bulb.y} r="10" fill={`url(#${id}-bulb)`} />
          <circle
            cx={bulb.x}
            cy={bulb.y}
            r="3"
            fill="#fff1c9"
            className="twinkle"
            style={{ "--d": `${bulb.d.toFixed(2)}s`, animationDelay: `${bulb.delay.toFixed(2)}s` }}
          />
        </g>
      ))}

      {lanterns.map(([x, y, r, , outer], i) => {
        const cord = 26 + (i % 3) * 18;
        const cy = y + cord + r;
        return (
          <g key={i} className="sway" style={{ "--d": `${(5 + rand() * 3).toFixed(2)}s`, animationDelay: `${(-rand() * 4).toFixed(2)}s` }}>
            <line x1={x} y1={y} x2={x} y2={y + cord} stroke="#3d4a34" strokeWidth="1.2" />
            <circle cx={x} cy={cy} r={r * 2.6} fill={`url(#${id}-glow)`} />
            <circle cx={x} cy={cy} r={r} fill={`url(#${id}-l${i})`} />
            {[0.45, 0.8].map((k) => (
              <ellipse key={k} cx={x} cy={cy} rx={r * k} ry={r} fill="none" stroke={outer} strokeOpacity="0.6" strokeWidth="1" />
            ))}
            <rect x={x - r * 0.35} y={cy - r - 4} width={r * 0.7} height="6" rx="2" fill="#5c4630" />
          </g>
        );
      })}
    </svg>
  );
}
