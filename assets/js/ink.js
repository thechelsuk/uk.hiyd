(() => {
  const ns = "http://www.w3.org/2000/svg";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svg = (markup) => {
    const t = document.createElement("template");
    t.innerHTML = markup.trim();
    return t.content.firstElementChild;
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const progress = (el, start = 1, end = 0) => {
    const r = el.getBoundingClientRect();
    const h = innerHeight;
    return clamp((h * start - r.top) / (h * start - h * end + r.height * 0.5));
  };
  const updates = [];

  const hero = document.querySelector(".hero");
  if (hero) {
    const drips = svg(`<svg class="ink-drips" aria-hidden="true" viewBox="0 0 1200 160" preserveAspectRatio="none">
      <defs><filter id="drip-edge" x="-5%" y="-20%" width="110%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04 0.09" numOctaves="2" seed="9"/>
        <feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs>
      <g fill="rgb(10,7,5)" filter="url(#drip-edge)"><rect x="-20" y="-10" width="1240" height="16"/></g></svg>`);
    const g = drips.querySelector("g");
    const spec = [[90, 7, 0.22], [300, 11, 0.35], [520, 6, 0.15], [690, 9, 0.28], [1180, 6, 0.18]];
    const parts = spec.map(([x, w, len]) => {
      const r = document.createElementNS(ns, "rect");
      r.setAttribute("x", x - w / 2);
      r.setAttribute("y", 0);
      r.setAttribute("width", w);
      r.setAttribute("rx", w / 2);
      const c = document.createElementNS(ns, "ellipse");
      c.setAttribute("cx", x);
      c.setAttribute("rx", w * 0.85);
      c.setAttribute("ry", w * 1.1);
      g.append(r, c);
      return { r, c, len, w };
    });
    hero.after(drips);
    const draw = (p) => {
      for (const { r, c, len, w } of parts) {
        const h = 10 + 140 * len * p;
        r.setAttribute("height", h);
        c.setAttribute("cy", h - w * 0.4);
      }
    };
    updates.push(() => draw(clamp(1 - hero.getBoundingClientRect().bottom / innerHeight + 0.35)));
    draw(reduce ? 0.6 : 0);
  }

  const howSection = document.querySelector("#how");
  if (hero && howSection) {
    const run = document.createElement("div");
    run.className = "ink-run";
    run.setAttribute("aria-hidden", "true");
    run.append(svg(`<svg class="ink-run__stream" viewBox="0 0 40 100" preserveAspectRatio="none">
      <defs><filter id="run-edge" x="-60%" y="-2%" width="220%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09 0.012" numOctaves="2" seed="3"/>
        <feDisplacementMap in="SourceGraphic" scale="7"/></filter></defs>
      <path fill="rgb(10,7,5)" filter="url(#run-edge)" d="M6 0 H34 C30 30 26 60 25 100 H15 C14 60 10 30 6 0 Z"/></svg>`),
      svg(`<svg class="ink-run__splash" viewBox="-120 -120 240 240">
      <defs><filter id="splash-edge" x="-60%" y="-60%" width="220%" height="220%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="21"/>
        <feDisplacementMap in="SourceGraphic" scale="34"/></filter></defs>
      <g fill="rgb(10,7,5)" filter="url(#splash-edge)"></g></svg>`));
    const sg = run.querySelector(".ink-run__splash g");
    const bits = [[0, 0, 46, 0]];
    for (let i = 0; i < 26; i++) {
      const a = i * 2.39996 + 0.4;
      const d = 58 + ((i * 29) % 46);
      bits.push([Math.cos(a) * d, Math.sin(a) * d * 0.8, 3 + ((i * 11) % 9), 0.15 + ((i * 7) % 10) / 14]);
    }
    for (let i = 0; i < 7; i++) {
      const a = -0.3 + i * 0.95;
      bits.push([Math.cos(a) * 40, Math.sin(a) * 34, 15, 0.05]);
      bits.push([Math.cos(a) * 64, Math.sin(a) * 52, 8, 0.2]);
    }
    const dots = bits.map(([x, y, r, at]) => {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", x.toFixed(1));
      c.setAttribute("cy", y.toFixed(1));
      sg.append(c);
      return { c, r, at };
    });
    howSection.prepend(run);
    const stream = run.querySelector(".ink-run__stream");
    const splash = run.querySelector(".ink-run__splash");
    const flow = (p) => {
      const reach = howSection.offsetHeight * 0.82;
      const f = Math.min(1, p / 0.8);
      const len = Math.max(0, reach * f);
      stream.style.height = `${len}px`;
      splash.style.top = `${len}px`;
      const s = clamp((p - 0.8) / 0.2);
      for (const { c, r, at } of dots) c.setAttribute("r", s > at ? (r * Math.min(1, (s - at) * 3 + 0.4)).toFixed(1) : 0);
    };
    updates.push(() => flow(clamp((innerHeight * 0.9 - howSection.getBoundingClientRect().top) / (innerHeight * 1.2))));
    flow(reduce ? 1 : 0);
  }

  const how = document.querySelector("#how .wrap");
  if (how) {
    const fig = document.createElement("figure");
    fig.className = "specimen";
    fig.setAttribute("aria-hidden", "true");
    fig.append(svg(`<svg viewBox="0 0 650 961">
      <defs><filter id="hyde" x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence id="hyde-noise" type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="4" result="n"/>
        <feDisplacementMap id="hyde-warp" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" result="w"/>
        <feMorphology id="hyde-swell" in="w" operator="dilate" radius="0" result="s"/>
        <feFlood id="hyde-ink" flood-color="#6b4a2e"/>
        <feComposite in2="s" operator="in"/>
      </filter></defs>
      <image href="/assets/gothic/ink-skull.webp" width="650" height="961" filter="url(#hyde)"/></svg>`));
    how.prepend(fig);
    const warp = fig.querySelector("#hyde-warp");
    const swell = fig.querySelector("#hyde-swell");
    const noise = fig.querySelector("#hyde-noise");
    const flood = fig.querySelector("#hyde-ink");
    const dark = () => getComputedStyle(document.documentElement).colorScheme === "dark";
    const morph = (p) => {
      const e = p * p;
      warp.setAttribute("scale", (e * 48).toFixed(1));
      swell.setAttribute("radius", (e * 1.1).toFixed(2));
      noise.setAttribute("baseFrequency", (0.011 + e * 0.012).toFixed(4));
      const from = dark() ? [214, 196, 160] : [95, 66, 40];
      const to = dark() ? [190, 50, 32] : [130, 22, 12];
      const c = from.map((v, i) => Math.round(lerp(v, to[i], e)));
      flood.setAttribute("flood-color", `rgb(${c})`);
      fig.style.opacity = lerp(dark() ? 0.42 : 0.5, 0.85, e);
      fig.style.transform = `translateY(${(p * 6).toFixed(1)}rem) rotate(${lerp(-3, 4, e).toFixed(1)}deg)`;
    };
    updates.push(() => morph(clamp((innerHeight * 0.95 - document.querySelector("#how").getBoundingClientRect().top) / (innerHeight * 1.35))));
    morph(reduce ? 0.55 : 0);
  }

  const ghosts = [
    ["#features", "ghost--anatomy", 0.18],
    ["#faq-home", "ghost--notebook", 0.1],
  ];
  for (const [sel, cls, speed] of ghosts) {
    const host = document.querySelector(sel);
    if (!host) continue;
    const el = document.createElement("div");
    el.className = `ghost ${cls}`;
    el.setAttribute("aria-hidden", "true");
    host.prepend(el);
    const base = getComputedStyle(el).transform;
    if (!reduce) {
      updates.push(() => {
        const r = host.getBoundingClientRect();
        const y = (r.top + r.height / 2 - innerHeight / 2) * speed;
        el.style.transform = `translateY(${y.toFixed(1)}px) ${base === "none" ? "" : base}`;
      });
    }
  }

  const guides = document.querySelector("#guides .wrap");
  if (guides) {
    const stain = document.createElement("div");
    stain.className = "stain";
    stain.setAttribute("aria-hidden", "true");
    const spill = document.createElement("div");
    spill.className = "spill";
    spill.setAttribute("aria-hidden", "true");
    spill.append(svg(`<svg viewBox="-100 -100 200 200">
      <defs><filter id="spill-edge" x="-50%" y="-50%" width="200%" height="200%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="11"/>
        <feDisplacementMap in="SourceGraphic" scale="26"/></filter></defs>
      <g fill="var(--spill)" filter="url(#spill-edge)"><circle class="pool" r="0"/></g></svg>`));
    const pool = spill.querySelector(".pool");
    const g = spill.querySelector("g");
    const drops = Array.from({ length: 18 }, (_, i) => {
      const a = i * 2.39996;
      const d = 52 + ((i * 37) % 40);
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", (Math.cos(a) * d).toFixed(1));
      c.setAttribute("cy", (Math.sin(a) * d).toFixed(1));
      g.append(c);
      return { c, r: 2 + ((i * 13) % 7), at: 0.25 + ((i * 7) % 10) / 20 };
    });
    guides.append(stain, spill);
    const grow = (p) => {
      pool.setAttribute("r", (p * 44).toFixed(1));
      for (const { c, r, at } of drops) c.setAttribute("r", p > at ? r : 0);
    };
    updates.push(() => grow(clamp(progress(document.querySelector("#guides"), 0.95, 0.35) * 1.4)));
    grow(reduce ? 1 : 0);
  }

  if (!reduce && updates.length) {
    let queued = false;
    const run = () => {
      queued = false;
      for (const u of updates) u();
    };
    addEventListener("scroll", () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(run);
      }
    }, { passive: true });
    addEventListener("resize", run);
    run();
  }
})();
