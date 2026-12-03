import { seeded } from "./seeded";

const leafD = (k) =>
  `M0 ${3 * k} C ${5 * k} ${-1 * k}, ${12 * k} ${3 * k}, ${9 * k} ${12 * k} C ${7 * k} ${18 * k}, ${2 * k} ${21 * k}, 0 ${24 * k} C ${-2 * k} ${21 * k}, ${-7 * k} ${18 * k}, ${-9 * k} ${12 * k} C ${-12 * k} ${3 * k}, ${-5 * k} ${-1 * k}, 0 ${3 * k}Z`;

const round = (n) => Math.round(n * 100) / 100;

// Soft pothos shadows falling across the wall from plants out of frame
export function LeafShadow() {
  const rand = seeded(42);
  const stems = [[60, 420, 1.6], [250, 600, 1.8], [470, 360, 1.5]].map(([x, len, k], i) => {
    const bend = (i % 2 ? 1 : -1) * 24;
    const leaves = [];
    for (let t = 0.1; t < 1; t += 0.13 + rand() * 0.05) {
      const y = -10 + (len + 10) * t;
      const cx = x + bend * 2 * t * (1 - t);
      const side = Math.round(t * 11) % 2 ? 1 : -1;
      leaves.push({ d: leafD(round(k * (0.8 + rand() * 0.4))), transform: `translate(${round(cx)} ${round(y)}) rotate(${side * 55})` });
    }
    return { x, len, bend, leaves, i };
  });

  return (
    <svg
      viewBox="0 0 600 700"
      preserveAspectRatio="xMinYMin slice"
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 -z-10 h-full w-[62%] origin-top-left -skew-x-[14deg] opacity-[0.11] mix-blend-multiply blur-[6px]"
    >
      {stems.map(({ x, len, bend, leaves, i }) => (
        <g key={i} className="sway" style={{ "--d": `${6 + i * 1.3}s`, "--a": "-3deg", animationDelay: `${-i * 1.7}s` }}>
          <path d={`M${x} -10 Q ${x + bend} ${len / 2} ${x} ${len}`} fill="none" stroke="#5c2f3a" strokeWidth="3" />
          {leaves.map((leaf, j) => (
            <path key={j} d={leaf.d} transform={leaf.transform} fill="#5c2f3a" />
          ))}
        </g>
      ))}
    </svg>
  );
}

const heartLeaf = "M0 0 C -11 -1, -15 11, 0 21 C 15 11, 11 -1, 0 0Z";
const trailBeads = { pink: ["#f7c3cf", "#c95a7a"], clear: ["#fbf3ef", "#c9a49b"], green: ["#cfe5c6", "#3f7a50"] };

// Pothos trailing down from a brass hook, with a few glass beads threaded on
export function TrailingVine({ className = "", seed = 7 }) {
  const rand = seeded(seed);
  const strands = [[82, 330, 14], [124, 250, -12], [40, 200, -16]].map(([x, len, bend], s) => {
    const leaves = [], beads = [];
    for (let t = 0.08, i = 0; t < 0.97; t += 0.075 + rand() * 0.03, i++) {
      const y = 14 + len * t;
      const cx = x + bend * 4 * t * (1 - t);
      const side = i % 2 ? 1 : -1;
      if (i % 4 === 2) {
        beads.push({ cx: round(cx), cy: round(y), palette: ["pink", "clear", "green"][(i + s) % 3] });
        continue;
      }
      const fill = (i + s) % 5 === 1 ? "#f4b2c3" : (i + s) % 2 ? "#8dbb86" : "#6f9f70";
      leaves.push({ fill, transform: `translate(${round(cx)} ${round(y)}) rotate(${side * (38 + rand() * 18)}) scale(${round(0.8 + rand() * 0.35)})` });
    }
    return { d: `M${x} 14 Q ${x + bend * 2} ${14 + len / 2} ${x} ${14 + len}`, leaves, beads, s };
  });

  return (
    <svg viewBox="0 0 160 360" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <path d="M30 2 H 134" stroke="#c59a62" strokeWidth="4" strokeLinecap="round" />
      {strands.map(({ d, leaves, beads, s }) => (
        <g key={s} className="sway" style={{ "--d": `${5.5 + s * 1.2}s`, "--a": "2deg", animationDelay: `${-s * 1.4}s` }}>
          <path d={d} fill="none" stroke="#3b2229" strokeWidth="2.6" strokeLinecap="round" />
          <path d={d} fill="none" stroke="#8fbf86" strokeWidth="1" strokeLinecap="round" />
          {leaves.map((leaf, i) => (
            <path key={i} d={heartLeaf} transform={leaf.transform} fill={leaf.fill} stroke="#3b2229" strokeWidth="1.3" />
          ))}
          {beads.map((bead, i) => (
            <g key={`b${i}`}>
              <circle cx={bead.cx} cy={bead.cy} r="5" fill={trailBeads[bead.palette][0]} stroke="#3b2229" strokeWidth="1.4" />
              <circle cx={bead.cx - 1.6} cy={bead.cy - 1.8} r="1.3" fill="#fff" opacity="0.9" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

const plantLeaf = "M0 0 C 40 -16, 66 -78, 0 -160 C -66 -78, -40 -16, 0 0Z";
const plantLeaves = [[-62, 0.78, 150], [-34, 1.0, 120], [-8, 1.12, 90], [18, 1.04, 110], [44, 0.92, 140], [70, 0.74, 170]];

// Pink variegated plant peeking in at the corner of the hero
export function WallPlant({ className = "" }) {
  return (
    <svg viewBox="0 0 340 300" aria-hidden="true" className={`pointer-events-none overflow-visible ${className}`}>
      <defs>
        {plantLeaves.map((_, i) => (
          <clipPath key={i} id={`plant-leaf-${i}`}>
            <path d={plantLeaf} />
          </clipPath>
        ))}
      </defs>
      {plantLeaves.map(([rot, k, stem], i) => {
        const rad = (rot * Math.PI) / 180;
        const bx = 190, by = 300;
        const tx = round(bx + Math.sin(rad) * stem), ty = round(by - Math.cos(rad) * stem);
        const side = i % 2 ? 1 : -1;
        return (
          <g key={i} className="sway-up" style={{ "--d": `${5 + i * 0.7}s`, animationDelay: `${-i * 0.9}s` }}>
            <path d={`M${bx} ${by} Q ${round(bx + Math.sin(rad) * stem * 0.3)} ${by - stem * 0.7} ${tx} ${ty}`} fill="none" stroke="#cf7a92" strokeWidth="4" strokeLinecap="round" />
            <g transform={`translate(${tx} ${ty}) rotate(${rot}) scale(${k})`}>
              <path d={plantLeaf} fill={i % 3 === 1 ? "#f3a9bc" : "#f6bccb"} />
              <g clipPath={`url(#plant-leaf-${i})`}>
                <ellipse cx={side * 34} cy={-70 - (i % 3) * 18} rx="30" ry="56" fill="#3f7a50" transform={`rotate(${side * 18})`} />
                <ellipse cx={-side * 30} cy="-128" rx="16" ry="22" fill="#5f9a62" opacity="0.9" />
                <path d={plantLeaf} fill="none" stroke="#2f6a45" strokeWidth="5" opacity="0.55" />
              </g>
              <path d="M0 0 L0 -150" stroke="#d9708c" strokeWidth="2.4" fill="none" />
              {[-40, -70, -100].map((vy) => (
                <g key={vy} stroke="#e391a6" strokeWidth="1.2" fill="none" opacity="0.8">
                  <path d={`M0 ${vy} Q 18 ${vy - 12} 30 ${vy - 30}`} />
                  <path d={`M0 ${vy} Q -18 ${vy - 12} -30 ${vy - 30}`} />
                </g>
              ))}
            </g>
          </g>
        );
      })}
      <path d="M138 300 L150 262 H232 L244 300Z" fill="#efe4dc" />
      <rect x="146" y="256" width="90" height="10" rx="3" fill="#f8efe9" />
    </svg>
  );
}
