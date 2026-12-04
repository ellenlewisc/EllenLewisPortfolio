"use client";
import { useEffect, useRef, useState } from "react";

const c = { keyword: "#c2577a", name: "#3b2229", punct: "#6e4d52", fn: "#a8743a", string: "#3f7a50" };
const pad = (key) => " ".repeat(2 + 6 - key.length);
const field = (key, value) => [["  " + key + ":", c.name], [pad(key), c.punct], [`"${value}"`, c.string], [",", c.punct]];

const lines = [
  [["const ", c.keyword], ["garden", c.name], [" = ", c.punct], ["await ", c.keyword], ["plant", c.fn], ["({", c.punct]],
  field("soil", "Azure"),
  field("roots", "SQL"),
  field("stem", "C# & .NET"),
  field("leaves", "React"),
  [["});", c.punct]],
  [["garden", c.name], [".", c.punct], ["grow", c.fn], ["();", c.punct]],
];

const X = 142, Y0 = 96, LH = 21;

// Laptop on the desk whose screen shows the full stack as a plant, then types the call that grows it
export default function Laptop({ play, instant, onGrow }) {
  const textRefs = useRef([]);
  const caretRef = useRef(null);
  const onGrowRef = useRef(onGrow);
  const [bloomed, setBloomed] = useState(false);
  onGrowRef.current = onGrow;

  useEffect(() => {
    const rows = textRefs.current.map((t, i) => ({ t, spans: [...t.children], len: lines[i].reduce((n, [s]) => n + s.length, 0) }));
    const show = (row, n) => {
      rows[row].spans.forEach((span, i) => {
        const full = lines[row][i][0];
        span.textContent = full.slice(0, Math.max(0, Math.min(full.length, n)));
        n -= full.length;
      });
      caretRef.current.setAttribute("x", X + rows[row].t.getComputedTextLength() + 1);
      caretRef.current.setAttribute("y", Y0 + row * LH - 11);
    };

    const last = rows.length - 1;
    rows.forEach((_, i) => show(i, Infinity));
    if (instant) {
      setBloomed(true);
      return;
    }
    show(last, 0);
    if (!play) return;

    let n = 0, timer = 0;
    const tick = () => {
      show(last, ++n);
      if (n < rows[last].len) {
        timer = setTimeout(tick, 45 + Math.random() * 35);
        return;
      }
      setBloomed(true);
      onGrowRef.current?.();
    };
    timer = setTimeout(tick, 200);
    return () => clearTimeout(timer);
  }, [play, instant]);

  return (
    <svg
      viewBox="0 0 520 300"
      role="img"
      aria-label="A laptop on a desk typing code that describes a full stack as a plant: Azure soil, SQL roots, a C# and .NET stem and React leaves, beside a mug of tea and a magnolia in a glass vase"
      className="block h-auto w-full overflow-visible drop-shadow-[0_24px_40px_rgba(217,112,140,0.3)]"
    >
      <defs>
        <radialGradient id="laptop-glow" cx=".5" cy=".55" r=".55">
          <stop offset="0" stopColor="#fff4dc" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff4dc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="laptop-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".4" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="laptop-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0c4b6" />
          <stop offset="1" stopColor="#e3a999" />
        </linearGradient>
        <linearGradient id="laptop-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6d3c7" />
          <stop offset="1" stopColor="#e7b2a3" />
        </linearGradient>
        <clipPath id="laptop-screen">
          <rect x="114" y="44" width="292" height="204" rx="7" />
        </clipPath>
      </defs>

      <ellipse cx="260" cy="150" rx="250" ry="150" fill="url(#laptop-glow)" />

      <g data-prop>
        <path className="steam" d="M24 236 C 18 226, 30 220, 24 208" fill="none" stroke="#c9a49b" strokeWidth="2" strokeLinecap="round" />
        <path className="steam" style={{ animationDelay: "-1.6s" }} d="M38 236 C 32 226, 44 220, 38 208" fill="none" stroke="#c9a49b" strokeWidth="2" strokeLinecap="round" />
        <path d="M50 256 C 66 256, 66 282, 50 282" fill="none" stroke="#3b2229" strokeWidth="2.5" />
        <rect x="12" y="244" width="40" height="50" rx="7" fill="#a8c69a" stroke="#3b2229" strokeWidth="2.5" />
        <path d="M32 262 c -4 -5, -11 -1, -7 5 l 7 7 l 7 -7 c 4 -6, -3 -10, -7 -5z" fill="#f2a3b8" stroke="#3b2229" strokeWidth="1.5" />
      </g>

      <g data-machine>
        <rect x="100" y="30" width="320" height="232" rx="14" fill="url(#laptop-lid)" stroke="#3b2229" strokeWidth="3" />
        <circle cx="260" cy="37" r="2" fill="#3b2229" opacity=".55" />
        <g clipPath="url(#laptop-screen)">
          <rect x="114" y="44" width="292" height="204" fill="#fff8f1" />
          <rect x="114" y="44" width="292" height="24" fill="#fbe6e0" />
          <rect x="168" y="48" width="84" height="20" rx="4" fill="#fff8f1" />
          <rect x="114" y="68" width="22" height="180" fill="#fdf0ea" />
          <polygon points="114,44 250,44 114,200" fill="url(#laptop-sheen)" />
        </g>
        <circle cx="126" cy="56" r="4" fill="#ec8aa4" />
        <circle cx="138" cy="56" r="4" fill="#f5cf74" />
        <circle cx="150" cy="56" r="4" fill="#a8c69a" />
        <text x="210" y="62" textAnchor="middle" fill="#6e4d52" style={{ font: '500 11px var(--font-switzer), sans-serif' }}>
          garden.js
        </text>
        <g style={{ font: "12.5px var(--font-jetbrains), ui-monospace, Consolas, monospace" }}>
          {lines.map((parts, i) => (
            <g key={i}>
              <text x="131" y={Y0 + i * LH} textAnchor="end" fill="#d8b9b1">
                {i + 1}
              </text>
              <text x={X} y={Y0 + i * LH} xmlSpace="preserve" style={{ whiteSpace: "pre" }} ref={(el) => (textRefs.current[i] = el)}>
                {parts.map(([text, fill], j) => (
                  <tspan key={j} fill={fill}>
                    {text}
                  </tspan>
                ))}
              </text>
            </g>
          ))}
        </g>
        <rect ref={caretRef} className="caret" x={X} y={Y0 - 11} width="2" height="14" fill="#3b2229" />
        <rect x="114" y="44" width="292" height="204" rx="7" fill="none" stroke="#3b2229" strokeWidth="1.5" />
        <path d="M70 262 H450 L470 288 Q472 294 464 294 H56 Q48 294 50 288 Z" fill="url(#laptop-deck)" stroke="#3b2229" strokeWidth="3" strokeLinejoin="round" />
        <rect x="226" y="263" width="68" height="6" rx="3" fill="#dca192" />
      </g>

      <g data-prop>
        <g className="sway-up" style={{ "--d": "5s" }}>
          <g
            className="transition-transform duration-700 ease-(--ease-out) motion-reduce:transition-none"
            style={{ transformBox: "view-box", transformOrigin: "488px 250px", transform: bloomed ? "none" : "scale(0.86)" }}
          >
            <path d="M488 250 C 486 220, 470 196, 474 160" fill="none" stroke="#3f7a50" strokeWidth="3" strokeLinecap="round" />
            <path d="M482 214 C 498 206, 508 190, 506 176 C 492 180, 482 196, 482 214Z" fill="#8dbb86" stroke="#3b2229" strokeWidth="1.8" />
            <g
              stroke="#3b2229"
              strokeWidth="1.8"
              className="transition-transform delay-100 duration-700 ease-(--ease-out) motion-reduce:transition-none"
              style={{ transformBox: "view-box", transformOrigin: "0 0", transform: `translate(474px, 160px) scale(${bloomed ? 1 : 0.78})` }}
            >
              <path d="M0 0 C -14 -10, -22 -34, -10 -48 C -2 -34, 4 -16, 0 0Z" fill="#f2a3b8" transform="rotate(-24)" />
              <path d="M0 0 C -14 -10, -22 -34, -10 -48 C -2 -34, 4 -16, 0 0Z" fill="#f7c3cf" transform="rotate(38) scale(-1 1)" />
              <path d="M0 0 C 12 -14, 12 -40, 0 -54 C -12 -40, -12 -14, 0 0Z" fill="#ec8aa4" />
            </g>
          </g>
        </g>
        <path d="M480 294 C 472 280, 474 266, 482 258 V244 H496 V258 C 504 266, 506 280, 498 294 Z" fill="rgba(255,255,255,.55)" stroke="#c9a49b" strokeWidth="2" />
        <path d="M478 280 C 482 286, 494 286, 500 280 C 500 286, 498 292, 497 294 H481 C 480 292, 478 286, 478 280Z" fill="#cfe4c4" opacity=".8" />
      </g>
    </svg>
  );
}
