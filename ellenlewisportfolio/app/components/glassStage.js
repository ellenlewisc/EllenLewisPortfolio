"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { seeded } from "./seeded";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const tints = {
  rose: ["#f6c9d3", "#f2b6c4", "#f9d9df", "#eea7b9", "#fbe4e8"],
  sage: ["#cfe2c4", "#bcd6ae", "#dcebd3", "#a9c99b", "#e6f0de"],
  amber: ["#f8dfb3", "#f3d09a", "#fbe9c9", "#efc485", "#fdf1dc"],
};

const COLS = 6, ROWS = 4;

function panes(seed, colors) {
  const rand = seeded(seed);
  const grid = [];
  for (let j = 0; j <= ROWS; j++) {
    grid.push([]);
    for (let i = 0; i <= COLS; i++) {
      const edgeX = i === 0 || i === COLS, edgeY = j === 0 || j === ROWS;
      const x = (i / COLS) * 160 + (edgeX ? 0 : (rand() - 0.5) * 16);
      const y = (j / ROWS) * 110 + (edgeY ? 0 : (rand() - 0.5) * 14);
      grid[j].push(`${Math.round(x * 10) / 10},${Math.round(y * 10) / 10}`);
    }
  }
  const out = [];
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      out.push({ points: [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]].join(" "), fill: colors[Math.floor(rand() * colors.length)] });
    }
  }
  return out;
}

export function LeadedPanes({ tint = "rose", seed = 1, className = "" }) {
  return (
    <svg viewBox="0 0 160 110" preserveAspectRatio="none" aria-hidden="true" className={`absolute inset-0 h-full w-full ${className}`}>
      {panes(seed, tints[tint]).map((cell, i) => (
        <polygon key={i} points={cell.points} fill={cell.fill} stroke="#3b2229" strokeOpacity="0.4" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

// A leaded-glass panel behind a project screen that pieces itself together on scroll
export default function GlassStage({ tint = "rose", seed = 1, href, label, children }) {
  const ref = useRef(null);
  const colors = tints[tint];
  const cells = panes(seed, colors);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scrollTrigger = { trigger: ref.current, start: "top 80%", once: true };
        gsap.from("[data-cell]", { opacity: 0, duration: 0.7, stagger: { amount: 0.5, from: "random" }, ease: "power1.out", scrollTrigger });
        gsap.from("[data-screen]", { y: 30, opacity: 0, duration: 1, delay: 0.25, ease: "expo.out", scrollTrigger });
      });
    },
    { scope: ref },
  );

  const Tag = href ? "a" : "div";
  const linkProps = href ? { href, target: "_blank", rel: "noopener noreferrer", tabIndex: -1, "aria-hidden": true, title: label } : {};

  return (
    <Tag
      ref={ref}
      {...linkProps}
      className="group relative grid aspect-[16/11] place-items-center overflow-hidden rounded-[22px] md:rounded-[28px]"
      style={{ background: colors[0] }}
    >
      <svg viewBox="0 0 160 110" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
        {cells.map((cell, i) => (
          <polygon key={i} data-cell points={cell.points} fill={cell.fill} />
        ))}
        {cells.map((cell, i) => (
          <polygon key={`c${i}`} points={cell.points} fill="none" stroke="#3b2229" strokeOpacity="0.28" strokeWidth="0.7" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div
        data-screen
        className={`relative w-full transition-transform duration-300 ease-(--ease-out) motion-reduce:transition-none ${href ? "[@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[5px]" : ""}`}
      >
        {children}
      </div>
    </Tag>
  );
}
