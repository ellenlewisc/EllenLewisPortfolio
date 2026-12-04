const palettes = {
  pink: ["#f7b6c6", "#d9607f", "#fff0f3"],
  rose: ["#ee93ab", "#b8466a", "#ffe1e9"],
  green: ["#6fb07c", "#2f5a43", "#d9f5d2"],
  clear: ["rgba(255,250,247,0.55)", "#c9a49b", "#ffffff"],
  gold: ["#f6dca8", "#c59a62", "#fff8e6"],
  leaf: ["#6fae6a", "#2f6a45", "#c4e6b0"],
  leafDeep: ["#4f9460", "#24533a", "#a9d79a"],
  leafPink: ["#f6b8c8", "#5b9560", "#ffe6ee"],
};

const beadPalettes = ["pink", "clear", "clear", "rose", "green", "clear", "gold", "pink", "clear"];

// Hanging planters with trailing vines and crystal bead strands, simulated as Verlet ropes
export function startCurtain(hero, canvas, reduceMotion) {
  const ctx = canvas.getContext("2d");
  const sprites = new Map();
  const mouse = { x: -999, y: -999, vx: 0, vy: 0, on: false };
  let W = 0, H = 0, dpr = 1, strands = [], planters = [], sparks = [], running = false, raf = 0;
  let grown = reduceMotion, growStart = 0;
  const leafEvery = 55, leafPop = 320;

  function sprite(kind, pal, size) {
    const key = kind + pal + size;
    if (sprites.has(key)) return sprites.get(key);
    const [base, dark, light] = palettes[pal];
    const top = kind === "drop" || kind === "leaf";
    const pad = 4;
    const w = kind === "drop" ? size * 1.3 : kind === "leaf" ? size * 2.4 : size * 2;
    const h = kind === "drop" ? size * 2.4 : kind === "leaf" ? size * 2.6 : size * 2;
    const c = document.createElement("canvas");
    c.width = Math.ceil((w + pad * 2) * dpr);
    c.height = Math.ceil((h + pad * 2) * dpr);
    const g = c.getContext("2d");
    g.scale(dpr, dpr);
    g.translate(pad + w / 2, pad + (top ? 0 : h / 2));
    const s = size;
    if (kind === "leaf") {
      g.beginPath();
      g.moveTo(0, s * 0.35);
      g.bezierCurveTo(s * 0.5, -s * 0.1, s * 1.2, s * 0.3, s * 0.95, s * 1.2);
      g.bezierCurveTo(s * 0.75, s * 1.8, s * 0.2, s * 2.15, 0, s * 2.5);
      g.bezierCurveTo(-s * 0.2, s * 2.15, -s * 0.75, s * 1.8, -s * 0.95, s * 1.2);
      g.bezierCurveTo(-s * 1.2, s * 0.3, -s * 0.5, -s * 0.1, 0, s * 0.35);
      const gr = g.createRadialGradient(-s * 0.2, s, s * 0.1, 0, s * 1.2, s * 1.5);
      gr.addColorStop(0, light);
      gr.addColorStop(0.5, base);
      gr.addColorStop(1, dark);
      g.fillStyle = gr;
      g.fill();
      g.strokeStyle = "rgba(255,255,255,0.45)";
      g.lineWidth = 0.8;
      g.beginPath();
      g.moveTo(0, s * 0.4);
      g.lineTo(0, s * 2.3);
      g.stroke();
    } else if (kind === "round") {
      const gr = g.createRadialGradient(-s * 0.35, -s * 0.4, s * 0.1, 0, 0, s);
      gr.addColorStop(0, light);
      gr.addColorStop(0.45, base);
      gr.addColorStop(1, dark);
      g.fillStyle = gr;
      g.beginPath();
      g.arc(0, 0, s, 0, Math.PI * 2);
      g.fill();
    } else if (kind === "facet") {
      const n = 8, pts = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.PI / 8;
        pts.push([Math.cos(a) * s, Math.sin(a) * s]);
      }
      for (let i = 0; i < n; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % n];
        g.fillStyle = i % 3 === 0 ? light : i % 3 === 1 ? base : dark;
        g.globalAlpha = 0.9;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(x1, y1);
        g.lineTo(x2, y2);
        g.closePath();
        g.fill();
      }
      g.globalAlpha = 1;
      g.fillStyle = light;
      g.beginPath();
      g.arc(0, 0, s * 0.38, 0, Math.PI * 2);
      g.fill();
    } else {
      const path = () => {
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(s * 0.75, s * 0.7, s * 0.68, s * 1.9, 0, s * 2.4);
        g.bezierCurveTo(-s * 0.68, s * 1.9, -s * 0.75, s * 0.7, 0, 0);
        g.closePath();
      };
      const gr = g.createLinearGradient(-s * 0.6, 0, s * 0.6, s * 2.4);
      gr.addColorStop(0, light);
      gr.addColorStop(0.5, base);
      gr.addColorStop(1, dark);
      path();
      g.fillStyle = gr;
      g.fill();
      g.save();
      path();
      g.clip();
      g.strokeStyle = "rgba(255,255,255,0.6)";
      g.lineWidth = 0.8;
      [[0, 0, 0, s * 2.4], [0, s * 0.9, s * 0.7, s * 1.4], [0, s * 0.9, -s * 0.7, s * 1.4], [-s * 0.5, s * 0.5, s * 0.5, s * 0.5]].forEach(([a, b, c2, d]) => {
        g.beginPath();
        g.moveTo(a, b);
        g.lineTo(c2, d);
        g.stroke();
      });
      g.fillStyle = "rgba(255,255,255,0.7)";
      g.beginPath();
      g.ellipse(-s * 0.22, s * 0.9, s * 0.12, s * 0.45, 0.2, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    const out = { c, w: w + pad * 2, h: h + pad * 2, ox: pad + w / 2, oy: top ? pad : pad + h / 2 };
    sprites.set(key, out);
    return out;
  }

  function build() {
    const r = hero.getBoundingClientRect();
    W = r.width;
    H = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sprites.clear();
    strands = [];
    planters = [];
    const mobile = W < 900;
    const fit = mobile ? 1 : Math.min(1, Math.max(0.6, Math.min(H, window.innerHeight) / 900));
    const plan = mobile
      ? [{ fx: 0.86, y: 116, pw: 54, n: 4, min: 70, max: 190 }]
      : [
          { fx: 0.53, y: 190, pw: 84, n: 4, min: 120, max: 340 },
          { fx: 0.735, y: 100, pw: 64, n: 3, min: 70, max: 195 },
          { fx: 0.95, y: 230, pw: 92, n: 4, min: 140, max: 410 },
        ];
    plan.forEach((pl) => {
      const p = { x: W * pl.fx, y: pl.y, pw: pl.pw, phase: Math.random() * 6.28, sx: 0 };
      planters.push(p);
      for (let k = 0; k < pl.n; k++) {
        const dx = (k / (pl.n - 1) - 0.5) * pl.pw * 0.8;
        const shape = (pl.n === 3 ? [0.85, 0.5, 1] : [0.9, 0.5, 0.7, 1])[k] - Math.random() * 0.08;
        const len = Math.min((pl.min + shape * (pl.max - pl.min)) * fit, H - pl.y - 30);
        const seg = mobile ? 14 : 19;
        const n = Math.max(3, Math.floor(len / seg));
        const squash = 0.2 + Math.random() * 0.25;
        const pts = [];
        for (let i = 0; i <= n; i++) {
          const y = pl.y + 4 + (reduceMotion ? i * seg : i * seg * squash);
          const roll = Math.random();
          const size = (mobile ? 0.75 : 1) * Math.max(4, 7 - i * 0.1 + Math.random() * 1.4);
          pts.push({ x: p.x + dx, y, px: p.x + dx, py: y, kind: "leaf", pal: roll < 0.22 ? "leafPink" : roll < 0.55 ? "leafDeep" : "leaf", size, side: i % 2 ? 1 : -1 });
        }
        const start = Math.min(pts.length, Math.max(3, Math.round(pts.length * (0.25 + Math.random() * 0.2))));
        strands.push({ pts, seg, phase: Math.random() * 6.28, vine: true, planter: p, dx, start, shown: grown ? pts.length : start });
      }
    });
    const beadXs = mobile ? [W * 0.05] : [0.6, 0.635, 0.67, 0.8, 0.835, 0.875].map((f) => W * f);
    beadXs.forEach((x) => {
      const lenFrac = mobile ? 0.12 + Math.random() * 0.12 : 0.28 + Math.random() * 0.34;
      const seg = mobile ? 17 : 21;
      const n = Math.max(4, Math.floor((H * lenFrac) / seg));
      const squash = 0.15 + Math.random() * 0.25;
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const roll = Math.random();
        const kind = i === n ? "drop" : roll < 0.45 ? "round" : roll < 0.85 ? "facet" : "drop";
        const k = mobile ? 0.8 : 1;
        const size = k * (kind === "drop" ? (i === n ? 13 + Math.random() * 6 : 8 + Math.random() * 3) : kind === "facet" ? 6.5 + Math.random() * 3 : 3.6 + Math.random() * 3);
        const y = reduceMotion ? i * seg : i * seg * squash;
        pts.push({ x, y, px: x, py: y, kind, pal: beadPalettes[Math.floor(Math.random() * beadPalettes.length)], size });
      }
      strands.push({ pts, seg, phase: Math.random() * 6.28 });
    });
  }

  function step(t) {
    const gravity = 0.32, damp = 0.986, R = 70;
    for (const p of planters) p.sx = Math.sin(t * 0.0007 + p.phase) * 2.5;
    for (const s of strands) {
      const pts = s.pts;
      if (s.vine) {
        pts[0].x = s.planter.x + s.dx + s.planter.sx;
        pts[0].y = s.planter.y + 2;
        const target = grown && growStart ? Math.min(pts.length, s.start + Math.floor((t - growStart) / leafEvery)) : s.shown;
        while (s.shown < target) {
          const p = pts[s.shown], prev = pts[s.shown - 1];
          p.x = p.px = prev.x;
          p.y = p.py = prev.y + s.seg * 0.9;
          p.born = t;
          s.shown++;
        }
      }
      const len = s.shown ?? pts.length;
      for (let i = 1; i < len; i++) {
        const p = pts[i];
        const vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp;
        p.px = p.x;
        p.py = p.y;
        p.x += vx + Math.sin(t * 0.0007 + s.phase + i * 0.2) * 0.012;
        p.y += vy + gravity;
        if (mouse.on) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < R && d > 0.01) {
            const f = (R - d) / R;
            p.x += (dx / d) * f * 3.2 + mouse.vx * 0.12 * f;
            p.y += (dy / d) * f * 1.2 + mouse.vy * 0.06 * f;
          }
        }
        if (Math.abs(vx) + Math.abs(vy) > 2.2 && Math.random() < 0.03 && p.kind !== "round" && p.kind !== "leaf") sparks.push({ x: p.x, y: p.y + p.size, life: 1 });
      }
      for (let k = 0; k < 4; k++) {
        for (let i = 0; i < len - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
          if (d <= s.seg) continue;
          const diff = (d - s.seg) / d;
          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
      }
    }
    if (Math.random() < 0.06 && strands.length) {
      const s = strands[Math.floor(Math.random() * strands.length)];
      const p = s.pts[Math.floor(Math.random() * s.pts.length)];
      if (p.kind !== "round" && p.kind !== "leaf") sparks.push({ x: p.x, y: p.y + p.size, life: 1 });
    }
    mouse.vx *= 0.8;
    mouse.vy *= 0.8;
  }

  function drawPlanter(p) {
    const x = p.x + p.sx, y = p.y, hw = p.pw / 2, d = p.pw * 0.55;
    ctx.strokeStyle = "rgba(150, 108, 66, 0.85)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(p.x, 0);
    ctx.lineTo(x - hw + 3, y);
    ctx.moveTo(p.x, 0);
    ctx.lineTo(x + hw - 3, y);
    ctx.stroke();
    [-2.7, -3.05, 2.95, 2.6, 3.3].forEach((a, i) => {
      const sp = sprite("leaf", i % 2 ? "leaf" : "leafDeep", 8);
      ctx.save();
      ctx.translate(x + (i - 2) * hw * 0.28, y + 2);
      ctx.rotate(a);
      ctx.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h);
      ctx.restore();
    });
    const gr = ctx.createLinearGradient(x - hw, 0, x + hw, 0);
    gr.addColorStop(0, "#d99484");
    gr.addColorStop(0.35, "#f6cabd");
    gr.addColorStop(1, "#c07a6a");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.moveTo(x - hw, y);
    ctx.bezierCurveTo(x - hw, y + d * 0.9, x - hw * 0.4, y + d, x, y + d);
    ctx.bezierCurveTo(x + hw * 0.4, y + d, x + hw, y + d * 0.9, x + hw, y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    [0.3, 0.55, 0.78].forEach((k) => {
      ctx.beginPath();
      ctx.ellipse(x, y + d * k * 0.9, hw * (1 - k * 0.45), hw * 0.08, 0, 0, Math.PI);
      ctx.stroke();
    });
    ctx.fillStyle = "#b86e60";
    ctx.beginPath();
    ctx.ellipse(x, y, hw, hw * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5a3b2e";
    ctx.beginPath();
    ctx.ellipse(x, y, hw * 0.86, hw * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#c59a62";
    ctx.fillRect(0, 0, W, 5);
    ctx.strokeStyle = "rgba(160, 118, 72, 0.55)";
    ctx.lineWidth = 0.8;
    for (const s of strands) {
      if (s.vine) continue;
      ctx.beginPath();
      s.pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.stroke();
    }
    for (const s of strands) {
      if (s.vine) continue;
      const pts = s.pts;
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i], prev = pts[i - 1];
        const sp = sprite(p.kind, p.pal, p.size);
        if (p.kind === "drop") {
          const ang = Math.atan2(p.x - prev.x, p.y - prev.y);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(-ang);
          ctx.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h);
          ctx.restore();
        } else {
          ctx.drawImage(sp.c, p.x - sp.ox, p.y - sp.oy, sp.w, sp.h);
        }
      }
    }
    for (const p of planters) drawPlanter(p);
    for (const s of strands) {
      if (!s.vine) continue;
      const pts = s.pts.slice(0, s.shown);
      ctx.strokeStyle = "#3f6e45";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.stroke();
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i], prev = pts[i - 1];
        const sp = sprite("leaf", p.pal, Math.round(p.size * 2) / 2);
        const ang = Math.atan2(p.x - prev.x, p.y - prev.y);
        const pop = p.born == null || t == null ? 1 : 0.3 + 0.7 * (1 - (1 - Math.min(1, (t - p.born) / leafPop)) ** 3);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(-ang + p.side * 0.8);
        ctx.scale(pop, pop);
        ctx.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h);
        ctx.restore();
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life -= 0.035;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      const r = 7 * Math.sin(s.life * Math.PI);
      ctx.save();
      ctx.globalAlpha = s.life;
      ctx.fillStyle = "#fffaf0";
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - r);
      ctx.quadraticCurveTo(s.x, s.y, s.x + r, s.y);
      ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + r);
      ctx.quadraticCurveTo(s.x, s.y, s.x - r, s.y);
      ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - r);
      ctx.fill();
      ctx.restore();
    }
  }

  function settle() {
    for (let i = 0; i < 300; i++) step(i * 16);
    sparks = [];
    draw();
  }

  function loop(t) {
    step(t);
    draw(t);
    if (running) raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceMotion) return;
    running = true;
    raf = requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  build();
  if (reduceMotion) settle();

  const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
  visibility.observe(hero);

  let resizeTimer = 0, lastWidth = W;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Mobile browsers resize on scroll as the URL bar hides; only rebuild when the width changes
      if (hero.getBoundingClientRect().width === lastWidth) return;
      build();
      lastWidth = W;
      if (reduceMotion) settle();
    }, 150);
  };
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (mouse.on) {
      mouse.vx = x - mouse.x;
      mouse.vy = y - mouse.y;
    }
    mouse.x = x;
    mouse.y = y;
    mouse.on = true;
  };
  const onLeave = () => {
    mouse.on = false;
  };
  window.addEventListener("resize", onResize);
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);

  const grow = () => {
    if (grown) return;
    grown = true;
    growStart = performance.now();
  };

  const destroy = () => {
    stop();
    visibility.disconnect();
    clearTimeout(resizeTimer);
    window.removeEventListener("resize", onResize);
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
  };

  return { grow, destroy };
}
