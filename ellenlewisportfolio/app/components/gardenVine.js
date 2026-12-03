"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const NS = "http://www.w3.org/2000/svg";
const beadPalettes = { pink: ["#fff0f3", "#f2a3b8", "#c95a7a"], green: ["#e4f5dc", "#8dbb86", "#3f7a50"], clear: ["#ffffff", "#f6ebe6", "#c9a49b"], gold: ["#fff8e6", "#f5cf74", "#b88a3e"] };
const nodePalettes = ["green", "gold", "pink"];
const leafD = "M0 0 C 6 -7, 17 -7, 24 0 C 17 7, 6 7, 0 0Z";
const petalD = "M0 0 C 11 -12, 14 -36, 0 -56 C -14 -36, -11 -12, 0 0Z";

function el(tag, attrs, parent) {
  const node = document.createElementNS(NS, tag);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  parent.appendChild(node);
  return node;
}

function line(d, stroke, width, parent) {
  return el("path", { d, fill: "none", stroke, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1 }, parent);
}

function bead(svg, x, y, r, palette, id) {
  const g = el("g", {}, svg);
  const [hi, mid, lo] = beadPalettes[palette];
  const gradient = el("radialGradient", { id, cx: ".35", cy: ".3", r: ".8" }, g);
  el("stop", { offset: "0", "stop-color": hi }, gradient);
  el("stop", { offset: ".55", "stop-color": mid }, gradient);
  el("stop", { offset: "1", "stop-color": lo }, gradient);
  el("circle", { cx: x, cy: y, r, fill: `url(#${id})`, stroke: "#3b2229", "stroke-width": 2 }, g);
  el("ellipse", { cx: x - r * 0.35, cy: y - r * 0.4, rx: r * 0.22, ry: r * 0.14, fill: "#fff", opacity: 0.85 }, g);
  return g;
}

// Draws the vine through each step's node: a main branch with commit beads, a feature branch around the build step, and a bloom at release
function drawVine(wrap, svg) {
  svg.textContent = "";
  const box = wrap.getBoundingClientRect();
  const W = box.width, H = box.height;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const mobile = W < 700;
  const nodes = [...wrap.querySelectorAll("[data-node]")].map((n) => {
    const r = n.getBoundingClientRect();
    return { x: r.left - box.left, y: r.top - box.top };
  });
  const cx = nodes[0].x, sway = mobile ? 7 : 18;
  const last = nodes[nodes.length - 1].y, yEnd = last + 96;
  const fy = (y) => Math.max(0, Math.min(1, y / yEnd));

  let d = `M${cx} 0`, prev = 0;
  nodes.forEach((n, i) => {
    const gap = n.y - prev, k = i % 2 ? 1 : -1;
    d += ` C ${cx + sway * k} ${prev + gap / 3}, ${cx - sway * k} ${n.y - gap / 3}, ${cx} ${n.y}`;
    prev = n.y;
  });
  d += ` C ${cx + sway} ${last + 40}, ${cx + 26} ${last + 70}, ${cx + 14} ${yEnd - 6} C ${cx + 6} ${yEnd + 4}, ${cx - 6} ${yEnd - 8}, ${cx + 2} ${yEnd - 14}`;

  const leafLayer = el("g", {}, svg);
  const trunk = [line(d, "#3b2229", mobile ? 6 : 8, svg), line(d, "#8fbf86", mobile ? 2.6 : 3.6, svg)];

  const [before, build, after] = nodes;
  const bx = cx + (mobile ? 34 : -84);
  const split = before.y + (build.y - before.y) * 0.32, merge = build.y + (after.y - build.y) * 0.68;
  const bd = `M${cx} ${split} C ${cx} ${split + 34}, ${bx} ${split + 14}, ${bx} ${split + 52} L ${bx} ${merge - 52} C ${bx} ${merge - 14}, ${cx} ${merge - 34}, ${cx} ${merge}`;
  const branch = [line(bd, "#3b2229", mobile ? 6 : 8, svg), line(bd, "#f0a7bc", mobile ? 2.6 : 3.6, svg)];
  const branchBeads = [build.y - 18, build.y + 14].map((y, i) => ({ y, el: bead(svg, bx, y, mobile ? 5 : 6.5, "pink", `vine-b${i}`) }));

  const path = trunk[1], total = path.getTotalLength(), leaves = [];
  for (let L = 30, i = 0; L < total - 40; L += mobile ? 38 : 44, i++) {
    const p = path.getPointAtLength(L);
    if (nodes.some((n) => Math.abs(n.y - p.y) < 26)) continue;
    const side = i % 2 ? 1 : -1;
    const angle = side > 0 ? -28 - ((i * 37) % 20) : 208 + ((i * 53) % 20);
    const g = el("g", { transform: `translate(${p.x} ${p.y}) rotate(${angle})` }, leafLayer);
    const fill = i % 5 === 3 ? "#f4b2c3" : i % 2 ? "#8dbb86" : "#6f9f70";
    leaves.push({ y: p.y, el: el("path", { d: leafD, fill, stroke: "#3b2229", "stroke-width": 1.4, transform: `scale(${mobile ? 0.8 : 1})` }, g) });
  }

  const beads = [], petals = [];
  let bloomY = 0, center = null;
  nodes.forEach((n, i) => {
    if (i < nodes.length - 1) {
      beads.push({ y: n.y, el: bead(svg, n.x, n.y, mobile ? 10 : 12.5, nodePalettes[i % nodePalettes.length], `vine-n${i}`) });
      return;
    }
    bloomY = n.y;
    const g = el("g", { transform: `translate(${n.x} ${n.y}) scale(${mobile ? 0.72 : 1})` }, svg);
    [[-62, "#f7c3cf"], [62, "#f7c3cf"], [-30, "#f2a3b8"], [30, "#f2a3b8"], [0, "#ec8aa4"]].forEach(([a, fill]) => {
      const petal = el("path", { d: petalD, fill, stroke: "#3b2229", "stroke-width": 2 }, g);
      gsap.set(petal, { rotation: a, svgOrigin: "0 0" });
      petals.push({ el: petal, a });
    });
    center = el("circle", { r: 8, fill: "#f5cf74", stroke: "#3b2229", "stroke-width": 2 }, g);
  });

  const buds = [[last + 44, 1], [last + 74, -1]].map(([y, k]) => {
    const p = path.getPointAtLength(Math.min(total - 2, total * fy(y)));
    return { y, el: el("path", { d: "M0 0 C 5 -4, 6 -12, 0 -18 C -6 -12, -5 -4, 0 0Z", fill: "#f2a3b8", stroke: "#3b2229", "stroke-width": 1.5, transform: `translate(${p.x} ${p.y}) rotate(${k * 70})` }, svg) };
  });

  return { trunk, branch, beads, branchBeads, leaves, petals, center, buds, bloomY, nodes, split, merge, fy };
}

export default function GardenVine({ steps }) {
  const wrapRef = useRef(null);
  const svgRef = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const wrap = wrapRef.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let tl = null, lastWidth = 0, timer = 0;

      const build = contextSafe(() => {
        const width = wrap.clientWidth;
        if (width === lastWidth) return;
        lastWidth = width;
        tl?.scrollTrigger?.kill();
        tl?.kill();
        gsap.set("[data-step-text]", { clearProps: "opacity,transform" });
        const v = drawVine(wrap, svgRef.current);
        if (reduce) return;

        gsap.set([...v.trunk, ...v.branch], { strokeDasharray: 1, strokeDashoffset: 1 });
        v.petals.forEach(({ el: petal }) => gsap.set(petal, { rotation: 0, scale: 0.3, svgOrigin: "0 0" }));
        tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top 72%", end: "bottom 72%", scrub: 0.6 } });
        tl.to(v.trunk, { strokeDashoffset: 0, duration: 1, ease: "none" }, 0);
        tl.to(v.branch, { strokeDashoffset: 0, duration: v.fy(v.merge) - v.fy(v.split), ease: "none" }, v.fy(v.split));
        const pop = (items, dur) => items.forEach(({ y, el: node }) => tl.from(node, { scale: 0, transformOrigin: "50% 50%", duration: dur, ease: "back.out(2.2)" }, Math.max(0, v.fy(y) - dur / 2)));
        pop(v.beads, 0.045);
        pop(v.branchBeads, 0.035);
        pop(v.buds, 0.03);
        v.leaves.forEach(({ y, el: leaf }) => tl.from(leaf, { scale: 0, svgOrigin: "0 0", duration: 0.04, ease: "power2.out" }, v.fy(y)));
        v.petals.forEach(({ el: petal, a }, i) => tl.to(petal, { rotation: a, scale: 1, svgOrigin: "0 0", duration: 0.07, ease: "back.out(1.6)" }, v.fy(v.bloomY) - 0.01 + i * 0.008));
        tl.from(v.center, { scale: 0, transformOrigin: "50% 50%", duration: 0.04, ease: "back.out(2)" }, v.fy(v.bloomY) - 0.01);
        wrap.querySelectorAll("[data-step-text]").forEach((text, i) => tl.from(text, { opacity: 0.2, y: 14, duration: 0.05, ease: "power2.out" }, Math.max(0, v.fy(v.nodes[i].y) - 0.05)));
      });

      document.fonts.ready.then(() => {
        build();
        ScrollTrigger.refresh();
      });
      const onResize = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          build();
          ScrollTrigger.refresh();
        }, 200);
      };
      window.addEventListener("resize", onResize);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("resize", onResize);
        tl?.scrollTrigger?.kill();
        tl?.kill();
      };
    },
    { scope: wrapRef },
  );

  return (
    <div ref={wrapRef} className="relative pt-10 pb-[120px]">
      <svg ref={svgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" />
      <ol className="relative">
        {steps.map((step, i) => {
          const left = i % 2 === 0;
          return (
            <li key={step.title} className="grid min-h-[140px] grid-cols-[76px_minmax(0,1fr)] items-center md:min-h-[170px] md:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)]">
              <span data-node aria-hidden="true" className="col-start-1 row-start-1 ml-[26px] h-px w-px justify-self-start md:col-start-2 md:ml-0 md:justify-self-center" />
              <div
                data-step-text
                className={`col-start-2 row-start-1 flex max-w-[26rem] items-baseline gap-[18px] ${left ? "md:col-start-1 md:flex-row-reverse md:justify-self-end md:text-right" : "md:col-start-3"}`}
              >
                <span aria-hidden="true" className="display text-[2.2rem] leading-none text-rose md:text-5xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[1.2rem] leading-[1.3] font-semibold">{step.title}</h3>
                  {step.detail && <p className="mt-1 text-lead-soft">{step.detail}</p>}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
