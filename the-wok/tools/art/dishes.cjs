/* ==========================================================================
   THE WOK — procedural top-down food art
   Generates SVG strings for every dish, the table, and floating ingredients.
   One light source (top-left), one camera (straight down), one plate family,
   so everything stays consistent. Rendered to transparent WebP by
   tools/render-art.cjs. Replace with photography via js/data/images.js.
   ========================================================================== */

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const f = (n) => +n.toFixed(1);

/* ---------- shared defs ---------- */
const defs = (id) => `
<defs>
  <filter id="grain-${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/>
    <feComposite in2="SourceGraphic" operator="in"/>
  </filter>
  <filter id="blur-${id}"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="blur2-${id}"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="blur14-${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="cast-${id}" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
    <feOffset dx="7" dy="10"/>
    <feComponentTransfer><feFuncA type="linear" slope=".42"/></feComponentTransfer>
    <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <radialGradient id="porcelain-${id}" cx=".42" cy=".38" r=".7">
    <stop offset="0" stop-color="#fffdf9"/><stop offset=".7" stop-color="#f4ede2"/><stop offset="1" stop-color="#ddd2c1"/>
  </radialGradient>
  <radialGradient id="well-${id}" cx=".58" cy=".62" r=".6">
    <stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#6b5a45" stop-opacity=".28"/>
  </radialGradient>
  <radialGradient id="crimsonGlaze-${id}" cx=".38" cy=".34" r=".75">
    <stop offset="0" stop-color="#c8303f"/><stop offset=".55" stop-color="#9e1828"/><stop offset="1" stop-color="#5e0c16"/>
  </radialGradient>
  <radialGradient id="charGlaze-${id}" cx=".38" cy=".34" r=".75">
    <stop offset="0" stop-color="#4a433d"/><stop offset=".6" stop-color="#2a2522"/><stop offset="1" stop-color="#151210"/>
  </radialGradient>
  <radialGradient id="olGlaze-${id}" cx=".38" cy=".34" r=".75">
    <stop offset="0" stop-color="#9a9a6c"/><stop offset=".6" stop-color="#73734d"/><stop offset="1" stop-color="#46462c"/>
  </radialGradient>
  <radialGradient id="bowlIn-${id}" cx=".6" cy=".64" r=".62">
    <stop offset="0" stop-color="#fbf6ee"/><stop offset=".85" stop-color="#eee4d4"/><stop offset="1" stop-color="#c9b99f"/>
  </radialGradient>
  <radialGradient id="dome-${id}" cx=".4" cy=".36" r=".64">
    <stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2b1606" stop-opacity=".38"/>
  </radialGradient>
  <linearGradient id="bamboo-${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#e9c98c"/><stop offset=".5" stop-color="#cfa462"/><stop offset="1" stop-color="#9c7136"/>
  </linearGradient>
  <pattern id="weave-${id}" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="34" height="34" fill="#d8b679"/>
    <rect width="17" height="34" fill="#c9a362"/>
    <rect y="0" width="34" height="17" fill="#e2c38a" opacity=".55"/>
    <path d="M0 17h34M17 0v34" stroke="#8d6a35" stroke-opacity=".35" stroke-width="2"/>
  </pattern>
</defs>`;

/* ---------- vessels ---------- */
function plate(id, opt = {}) {
  const band = opt.band || "#9e1828";
  let s = `<g filter="url(#cast-${id})"><circle cx="500" cy="500" r="472" fill="url(#porcelain-${id})"/></g>
  <circle cx="500" cy="500" r="470" fill="none" stroke="#cfc3b0" stroke-width="3"/>
  <circle cx="500" cy="500" r="436" fill="none" stroke="${band}" stroke-width="5" opacity=".9"/>
  <circle cx="500" cy="500" r="424" fill="none" stroke="${band}" stroke-width="1.6" opacity=".7" stroke-dasharray="2 10"/>
  <circle cx="500" cy="500" r="372" fill="url(#porcelain-${id})"/>
  <circle cx="500" cy="500" r="372" fill="url(#well-${id})"/>
  <path d="M190 330a360 360 0 0 1 250-170" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".7" filter="url(#blur2-${id})"/>`;
  return s;
}
function bowl(id, glaze = "crimsonGlaze", inner = 392) {
  return `<g filter="url(#cast-${id})"><circle cx="500" cy="500" r="470" fill="url(#${glaze}-${id})"/></g>
  <circle cx="500" cy="500" r="440" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>
  <circle cx="500" cy="500" r="${inner + 18}" fill="#f3ebdf"/>
  <circle cx="500" cy="500" r="${inner}" fill="url(#bowlIn-${id})"/>
  <path d="M120 400a390 390 0 0 1 190-250" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".35" filter="url(#blur2-${id})"/>`;
}
function steamer(id) {
  let s = `<g filter="url(#cast-${id})"><circle cx="500" cy="500" r="476" fill="url(#bamboo-${id})"/></g>`;
  for (let r = 470; r > 420; r -= 9) s += `<circle cx="500" cy="500" r="${r}" fill="none" stroke="#8a5f2a" stroke-opacity=".28" stroke-width="2"/>`;
  s += `<circle cx="500" cy="500" r="420" fill="url(#weave-${id})"/>
  <circle cx="500" cy="500" r="420" fill="url(#well-${id})"/>
  <circle cx="500" cy="500" r="392" fill="#f4ecd9" opacity=".96"/>`;
  // parchment holes
  for (let a = 0; a < 6.28; a += 0.42) for (const rr of [140, 270]) {
    s += `<circle cx="${f(500 + Math.cos(a + rr) * rr)}" cy="${f(500 + Math.sin(a + rr) * rr)}" r="7" fill="#c9a970" opacity=".7"/>`;
  }
  s += `<circle cx="500" cy="500" r="392" fill="url(#well-${id})"/>`;
  return s;
}
const grainOver = (id, r = 380) =>
  `<circle cx="500" cy="500" r="${r}" fill="#000" filter="url(#grain-${id})" opacity=".18" style="mix-blend-mode:multiply"/>`;

/* ---------- garnish primitives ---------- */
function scallions(R, n, cx = 500, cy = 500, spread = 300) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = R() * 6.283, d = Math.sqrt(R()) * spread;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, r = 9 + R() * 7;
    s += `<g transform="translate(${f(x)} ${f(y)}) scale(1 ${f(0.6 + R() * 0.4)}) rotate(${f(R() * 180)})">
      <circle r="${f(r)}" fill="none" stroke="#5f9c35" stroke-width="${f(r * 0.45)}"/>
      <circle r="${f(r)}" fill="none" stroke="#b6dc7a" stroke-width="${f(r * 0.16)}"/></g>`;
  }
  return s;
}
function chiliRings(R, n, cx = 500, cy = 500, spread = 300) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = R() * 6.283, d = Math.sqrt(R()) * spread;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, r = 10 + R() * 6;
    s += `<g transform="translate(${f(x)} ${f(y)})"><circle r="${f(r)}" fill="none" stroke="#c4161c" stroke-width="${f(r * 0.5)}"/>
      <circle r="${f(r * 0.35)}" fill="#f2d07a" opacity=".85"/><circle cx="${f(-r * .3)}" cy="${f(-r * .3)}" r="${f(r * .18)}" fill="#fff" opacity=".55"/></g>`;
  }
  return s;
}
function sesame(R, n, cx = 500, cy = 500, spread = 300, color = "#f3e6c4") {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = R() * 6.283, d = Math.sqrt(R()) * spread;
    s += `<ellipse cx="${f(cx + Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d)}" rx="5.5" ry="3" transform="rotate(${f(R() * 180)} ${f(cx + Math.cos(a) * d)} ${f(cy + Math.sin(a) * d)})" fill="${color}" stroke="#8c6c3a" stroke-opacity=".35" stroke-width=".8"/>`;
  }
  return s;
}
function cilantro(R, n, cx = 500, cy = 500, spread = 280) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = R() * 6.283, d = Math.sqrt(R()) * spread;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, k = 0.8 + R() * 0.7;
    s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(R() * 360)}) scale(${f(k)})">
      <path d="M0 0c-14-6-30-2-34 12 10 8 26 8 34-12z" fill="#3f8a2e"/><path d="M0 0c4-15 20-24 32-16-2 13-16 20-32 16z" fill="#4f9f37"/>
      <path d="M0 0c-6 14-2 30 12 34 8-10 6-26-12-34z" fill="#58a83d"/><path d="M0 0l-22 8M0 0l22-10M0 0l8 22" stroke="#2c6a1f" stroke-width="2"/></g>`;
  }
  return s;
}
function oilSheen(id, R, n, cx = 500, cy = 500, spread = 300) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = R() * 6.283, d = Math.sqrt(R()) * spread;
    s += `<ellipse cx="${f(cx + Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d)}" rx="${f(6 + R() * 16)}" ry="${f(3 + R() * 6)}" fill="#fff" opacity="${f(.25 + R() * .35)}" filter="url(#blur2-${id})"/>`;
  }
  return s;
}
// blob path around origin
function blob(R, r, pts = 9, jag = 0.22) {
  const p = [];
  for (let i = 0; i < pts; i++) {
    const a = (i / pts) * 6.283, rr = r * (1 - jag / 2 + R() * jag);
    p.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  let d = `M${f((p[0][0] + p[pts - 1][0]) / 2)} ${f((p[0][1] + p[pts - 1][1]) / 2)}`;
  for (let i = 0; i < pts; i++) {
    const c = p[i], n = p[(i + 1) % pts];
    d += `Q${f(c[0])} ${f(c[1])} ${f((c[0] + n[0]) / 2)} ${f((c[1] + n[1]) / 2)}`;
  }
  return d + "Z";
}

/* ---------- dishes ---------- */
const DISHES = {
  "har-gow"(id) {
    const R = rng(11);
    let s = steamer(id);
    const pos = [[350, 360], [640, 350], [360, 640], [650, 640], [500, 500]];
    pos.forEach(([x, y], i) => {
      const rot = R() * 360;
      s += `<g transform="translate(${x} ${y}) rotate(${f(rot)})" filter="url(#cast-${id})">
        <path d="M-118 20C-120-60-50-112 0-112S120-60 118 20C100 70 40 92 0 92S-100 70-118 20Z" fill="#efe6dc" opacity=".97"/>
        <path d="M-80 10C-70-40-20-62 18-58 60-54 84-20 76 18 54 50 10 56-24 50-56 44-82 34-80 10Z" fill="#f2a487" opacity=".62"/>
        <path d="M-50 -4c18-20 52-24 74-6" stroke="#e7846a" stroke-width="10" fill="none" opacity=".5" stroke-linecap="round"/>
        <path d="M-118 20C-120-60-50-112 0-112S120-60 118 20C100 70 40 92 0 92S-100 70-118 20Z" fill="url(#dome-${id})"/>
        ${Array.from({ length: 9 }, (_, k) => { const t = -100 + k * 25; return `<path d="M${t} ${f(-Math.sqrt(Math.max(0, 1 - (t / 120) ** 2)) * 106)}q6 34 4 70" stroke="#cdbfae" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>`; }).join("")}
        <ellipse cx="-38" cy="-62" rx="34" ry="13" transform="rotate(-24 -38 -62)" fill="#fff" opacity=".7" filter="url(#blur2-${id})"/>
      </g>`;
    });
    return s;
  },

  "char-siu-bao"(id) {
    const R = rng(23);
    let s = steamer(id);
    [[360, 370], [640, 370], [500, 640]].forEach(([x, y]) => {
      s += `<g transform="translate(${x} ${y}) rotate(${f(R() * 360)})" filter="url(#cast-${id})">
        <path d="${blob(R, 150, 12, 0.06)}" fill="#f8f2e7"/>
        <path d="${blob(R, 150, 12, 0.02)}" fill="url(#dome-${id})" opacity=".8"/>
        ${[0, 1, 2, 3, 4].map((k) => `<path d="M0 0l${f(Math.cos(k * 1.256) * 46)} ${f(Math.sin(k * 1.256) * 46)}" stroke="#d7c9b2" stroke-width="7" stroke-linecap="round"/>`).join("")}
        <path d="${blob(R, 24, 7, 0.4)}" fill="#a3202a"/><path d="${blob(R, 14, 6, 0.4)}" fill="#c63a2c" transform="translate(-4 -4)"/>
        <ellipse cx="-56" cy="-64" rx="42" ry="18" transform="rotate(-35 -56 -64)" fill="#fff" opacity=".85" filter="url(#blur2-${id})"/>
      </g>`;
    });
    return s;
  },

  "spring-rolls"(id) {
    const R = rng(31);
    let s = plate(id, { band: "#211d1a" });
    for (let i = 0; i < 5; i++) {
      const x = 400 + i * 12, y = 300 + i * 82, rot = -28 + R() * 6;
      let blisters = "";
      for (let k = 0; k < 26; k++) blisters += `<ellipse cx="${f(-140 + R() * 280)}" cy="${f(-24 + R() * 48)}" rx="${f(5 + R() * 9)}" ry="${f(3 + R() * 5)}" fill="${R() > .5 ? "#f6cf7c" : "#a8611f"}" opacity=".6"/>`;
      s += `<g transform="translate(${x} ${y}) rotate(${f(rot)})" filter="url(#cast-${id})">
        <rect x="-160" y="-38" width="320" height="76" rx="38" fill="#d8923a"/>
        <rect x="-160" y="-38" width="320" height="76" rx="38" fill="url(#dome-${id})"/>
        ${blisters}
        <path d="M-150 -18c40 10 70-6 110 4s70 2 110-6" stroke="#9b5418" stroke-width="3" fill="none" opacity=".5"/>
        <rect x="-130" y="-30" width="200" height="14" rx="7" fill="#ffe9b0" opacity=".55" filter="url(#blur2-${id})"/></g>`;
    }
    // dip
    s += `<g transform="translate(700 690)" filter="url(#cast-${id})"><circle r="110" fill="#f6f0e5"/><circle r="92" fill="#b8261b"/>
      <circle r="92" fill="url(#dome-${id})"/>${sesame(R, 14, 0, 0, 70)}${chiliRings(R, 3, 0, 0, 50)}
      <ellipse cx="-30" cy="-40" rx="30" ry="10" fill="#fff" opacity=".5" filter="url(#blur2-${id})"/></g>`;
    s += cilantro(R, 3, 300, 720, 60);
    return s;
  },

  "salt-pepper-squid"(id) {
    const R = rng(41);
    let s = plate(id, { band: "#73734d" });
    for (let i = 0; i < 26; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 250, x = 500 + Math.cos(a) * d, y = 500 + Math.sin(a) * d;
      const r = 34 + R() * 18;
      s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(R() * 360)}) scale(1 ${f(.7 + R() * .3)})" filter="url(#cast-${id})">
        <circle r="${f(r)}" fill="none" stroke="#c98a3b" stroke-width="${f(r * .55)}"/>
        <circle r="${f(r)}" fill="none" stroke="#e9b867" stroke-width="${f(r * .3)}" stroke-dasharray="6 5"/>
        <circle r="${f(r * .72)}" fill="none" stroke="#f9e3a8" stroke-width="3" opacity=".6"/></g>`;
    }
    s += chiliRings(R, 16, 500, 500, 280) + scallions(R, 14, 500, 500, 280);
    for (let i = 0; i < 40; i++) s += `<circle cx="${f(500 + (R() - .5) * 560)}" cy="${f(500 + (R() - .5) * 560)}" r="3" fill="#2a1f18" opacity=".7"/>`;
    return s;
  },

  "kung-pao"(id) {
    const R = rng(53);
    let s = bowl(id, "charGlaze");
    s += `<circle cx="500" cy="500" r="370" fill="#8a3214"/><circle cx="500" cy="500" r="370" fill="url(#dome-${id})"/>`;
    for (let i = 0; i < 22; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 280;
      s += `<g transform="translate(${f(500 + Math.cos(a) * d)} ${f(500 + Math.sin(a) * d)}) rotate(${f(R() * 360)})" filter="url(#cast-${id})">
        <path d="${blob(R, 42, 7, .45)}" fill="#a2481e"/><path d="${blob(R, 30, 6, .4)}" fill="#c4672c" transform="translate(-6 -8)"/>
        <ellipse cx="-12" cy="-16" rx="14" ry="6" fill="#ffd9a0" opacity=".6" filter="url(#blur2-${id})"/></g>`;
    }
    for (let i = 0; i < 16; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 290;
      s += `<g transform="translate(${f(500 + Math.cos(a) * d)} ${f(500 + Math.sin(a) * d)}) rotate(${f(R() * 360)})" filter="url(#cast-${id})">
        <path d="M-58 0C-40-22 30-20 58-4 36 14-36 20-58 0Z" fill="#8e0f14"/><path d="M-50-2C-30-14 20-14 46-4" stroke="#d7322f" stroke-width="5" fill="none"/>
        <path d="M58-4l18-6" stroke="#4c6b2a" stroke-width="7" stroke-linecap="round"/></g>`;
    }
    for (let i = 0; i < 34; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 300, x = 500 + Math.cos(a) * d, y = 500 + Math.sin(a) * d;
      s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(R() * 180)})"><ellipse rx="17" ry="11" fill="#e8c48f"/><path d="M-15 0h30" stroke="#b58a52" stroke-width="2"/><ellipse cx="-5" cy="-4" rx="6" ry="3" fill="#fff6e0" opacity=".7"/></g>`;
    }
    s += scallions(R, 18, 500, 500, 290) + oilSheen(id, R, 26, 500, 500, 320);
    return s;
  },

  "mapo-tofu"(id) {
    const R = rng(61);
    let s = bowl(id, "olGlaze");
    s += `<circle cx="500" cy="500" r="372" fill="#b52a10"/><circle cx="500" cy="500" r="372" fill="url(#dome-${id})"/>`;
    for (let i = 0; i < 160; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 350;
      s += `<path d="${blob(R, 5 + R() * 9, 6, .5)}" transform="translate(${f(500 + Math.cos(a) * d)} ${f(500 + Math.sin(a) * d)})" fill="${R() > .5 ? "#5a1d0c" : "#7c2a10"}"/>`;
    }
    const cubes = [];
    for (let i = 0; i < 70 && cubes.length < 16; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 270, x = 500 + Math.cos(a) * d, y = 500 + Math.sin(a) * d;
      if (cubes.every(([cx, cy]) => Math.hypot(cx - x, cy - y) > 92)) cubes.push([x, y]);
    }
    cubes.forEach(([x, y]) => {
      s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(R() * 90)})" filter="url(#cast-${id})">
        <rect x="-38" y="-38" width="76" height="76" rx="12" fill="#f7ecd3"/>
        <rect x="-38" y="-38" width="76" height="76" rx="12" fill="none" stroke="#d2531f" stroke-width="8" opacity=".55"/>
        <rect x="-26" y="-28" width="34" height="12" rx="6" fill="#fff" opacity=".7"/></g>`;
    });
    for (let i = 0; i < 50; i++) s += `<circle cx="${f(500 + (R() - .5) * 600)}" cy="${f(500 + (R() - .5) * 600)}" r="4" fill="#3b1408" opacity=".9"/>`;
    s += oilSheen(id, R, 40, 500, 500, 340) + scallions(R, 22, 500, 500, 300);
    return s;
  },

  "peking-duck"(id) {
    const R = rng(71);
    let s = plate(id, { band: "#9e1828" });
    const n = 11;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283;
      s += `<g transform="translate(500 500) rotate(${f(a * 57.3)}) translate(205 0)" filter="url(#cast-${id})">
        <path d="M-96-34C-40-56 60-52 100-24 108 0 104 26 96 36 40 54-40 54-96 36-106 10-106-14-96-34Z" fill="#d9907a"/>
        <path d="M-96-34C-40-56 60-52 100-24L96-6C40-28-40-30-96-14Z" fill="#7d2810"/>
        <path d="M-92-30C-40-48 50-46 94-22" stroke="#c4561c" stroke-width="6" fill="none"/>
        <path d="M-80 10c40 8 100 8 160-4" stroke="#b96a54" stroke-width="3" fill="none" opacity=".6"/>
        <ellipse cx="-10" cy="-34" rx="40" ry="6" fill="#ffd2a1" opacity=".75" filter="url(#blur2-${id})"/></g>`;
    }
    // center: cucumber + scallion batons + hoisin
    s += `<g filter="url(#cast-${id})"><circle cx="500" cy="500" r="92" fill="#f6f0e5"/><circle cx="500" cy="500" r="76" fill="#3a140b"/>
      <circle cx="500" cy="500" r="76" fill="url(#dome-${id})"/><ellipse cx="478" cy="474" rx="26" ry="9" fill="#fff" opacity=".35"/></g>`;
    for (let i = 0; i < 10; i++) {
      const a = R() * 6.283, x = 500 + Math.cos(a) * 125, y = 500 + Math.sin(a) * 125;
      s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a * 57.3 + 90)})"><rect x="-34" y="-7" width="68" height="14" rx="4" fill="${i % 2 ? "#6fa64a" : "#e9f0d2"}"/><rect x="-34" y="-7" width="68" height="5" rx="2" fill="${i % 2 ? "#3f7a2a" : "#78a352"}"/></g>`;
    }
    return s;
  },

  "char-siu"(id) {
    const R = rng(83);
    let s = plate(id, { band: "#211d1a" });
    for (let i = 0; i < 8; i++) {
      const y = 260 + i * 62, x = 500 + (i % 2) * 14 - 7;
      s += `<g transform="translate(${x} ${f(y)}) rotate(-12)" filter="url(#cast-${id})">
        <path d="M-200-34C-100-48 100-48 200-34 210 0 206 24 200 34 100 46-100 46-200 34-208 6-208-14-200-34Z" fill="#e09a80"/>
        <path d="M-200-34C-100-48 100-48 200-34L198-12C100-24-100-24-198-12Z" fill="#a3202a"/>
        <path d="M-180 2c90 10 250 8 360-4" stroke="#c97461" stroke-width="4" fill="none" opacity=".6"/>
        <path d="M-200 34C-100 46 100 46 200 34L196 22C100 34-100 34-196 22Z" fill="#8c1820" opacity=".85"/>
        <ellipse cx="-40" cy="-30" rx="90" ry="5" fill="#ffb3a0" opacity=".6" filter="url(#blur2-${id})"/></g>`;
    }
    s += `<path d="M300 300C380 420 460 360 520 480S640 560 700 680" stroke="#6a0f14" stroke-width="12" fill="none" opacity=".75" stroke-linecap="round"/>`;
    s += sesame(R, 60, 500, 500, 240) + scallions(R, 10, 500, 500, 230);
    return s;
  },

  "dan-dan"(id) {
    const R = rng(97);
    let s = bowl(id, "crimsonGlaze");
    s += `<circle cx="500" cy="500" r="372" fill="#b8320f"/><circle cx="500" cy="500" r="372" fill="url(#dome-${id})"/>`;
    s += oilSheen(id, R, 30, 500, 500, 350);
    // noodle swirl
    let noodles = "";
    for (let k = 0; k < 34; k++) {
      const off = R() * 6.283, r0 = 30 + R() * 30;
      let d = "";
      for (let t = 0; t <= 1.0001; t += 0.04) {
        const a = off + t * 9, r = r0 + t * (200 + R() * 20);
        d += (t === 0 ? "M" : "L") + f(500 + Math.cos(a) * r) + " " + f(500 + Math.sin(a) * r * .96);
      }
      noodles += `<path d="${d}" stroke="#c49a4a" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#f2d891" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    }
    s += `<g filter="url(#cast-${id})">${noodles}</g>`;
    s += `<circle cx="500" cy="500" r="270" fill="url(#dome-${id})" opacity=".7"/>`;
    // minced pork
    let pork = "";
    for (let i = 0; i < 70; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 90;
      pork += `<path d="${blob(R, 8 + R() * 8, 6, .5)}" transform="translate(${f(560 + Math.cos(a) * d)} ${f(430 + Math.sin(a) * d)})" fill="${R() > .5 ? "#5b2a12" : "#7a3a18"}"/>`;
    }
    s += `<g filter="url(#cast-${id})">${pork}</g>`;
    // bok choy
    s += `<g transform="translate(360 600) rotate(30)" filter="url(#cast-${id})"><path d="M0-30C60-60 160-44 190 0 160 44 60 60 0 30Z" fill="#3f8f2f"/><path d="M0-30C-50-22-80-10-90 0-80 10-50 22 0 30Z" fill="#e7efcf"/><path d="M-80 0H180" stroke="#cfe2a3" stroke-width="5"/><path d="M40-20l40 16M60 24l50-20M110-30l30 26" stroke="#2f6e24" stroke-width="3"/></g>`;
    s += sesame(R, 26, 500, 500, 240) + scallions(R, 14, 500, 500, 260);
    // crushed peanuts
    for (let i = 0; i < 24; i++) s += `<path d="${blob(R, 6 + R() * 6, 5, .5)}" transform="translate(${f(430 + (R() - .5) * 140)} ${f(420 + (R() - .5) * 120)})" fill="#e3bd82"/>`;
    return s;
  },

  "fried-rice"(id) {
    const R = rng(103);
    let s = bowl(id, "charGlaze");
    s += `<circle cx="500" cy="500" r="372" fill="#d9b867"/>`;
    let grains = "";
    for (let i = 0; i < 1500; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 360;
      const x = 500 + Math.cos(a) * d, y = 500 + Math.sin(a) * d;
      const c = ["#f5e6bd", "#ecd49a", "#e4c27a", "#f8ecd0", "#d9ac5e"][(R() * 5) | 0];
      grains += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="11" ry="5" transform="rotate(${f(R() * 180)} ${f(x)} ${f(y)})" fill="${c}"/>`;
    }
    s += grains;
    for (let i = 0; i < 26; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 320;
      s += `<path d="${blob(R, 16 + R() * 12, 7, .5)}" transform="translate(${f(500 + Math.cos(a) * d)} ${f(500 + Math.sin(a) * d)})" fill="#f7cf3c"/>`;
    }
    for (let i = 0; i < 40; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 330, x = 500 + Math.cos(a) * d, y = 500 + Math.sin(a) * d;
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="10" fill="#5f9c35"/><circle cx="${f(x - 3)}" cy="${f(y - 3)}" r="3.5" fill="#c9eb9a"/>`;
    }
    for (let i = 0; i < 26; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 320;
      s += `<rect x="${f(500 + Math.cos(a) * d)}" y="${f(500 + Math.sin(a) * d)}" width="14" height="14" rx="3" fill="#e2702b" transform="rotate(${f(R() * 90)} ${f(500 + Math.cos(a) * d)} ${f(500 + Math.sin(a) * d)})"/>`;
    }
    s += `<circle cx="500" cy="500" r="372" fill="url(#dome-${id})"/>` + scallions(R, 16, 500, 500, 300);
    s += `<g transform="translate(520 470)" filter="url(#cast-${id})"><path d="${blob(R, 120, 11, .18)}" fill="#fff8ea"/><circle r="52" fill="#f4a51c"/><circle r="52" fill="url(#dome-${id})"/><ellipse cx="-16" cy="-20" rx="18" ry="8" fill="#fff" opacity=".6"/></g>`;
    return s;
  },

  "wok-prawns"(id) {
    const R = rng(113);
    let s = plate(id, { band: "#9e1828" });
    s += `<path d="${blob(R, 330, 12, .15)}" transform="translate(500 500)" fill="#c8551d" opacity=".55"/>`;
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.283 + R() * .3, d = i === 8 ? 0 : 200 + R() * 30;
      s += `<g transform="translate(${f(500 + Math.cos(a) * d)} ${f(500 + Math.sin(a) * d)}) rotate(${f(a * 57.3 + R() * 40)})" filter="url(#cast-${id})">
        <path d="M-70 20A80 80 0 1 1 40 74" stroke="#e8673a" stroke-width="46" fill="none" stroke-linecap="round"/>
        <path d="M-70 20A80 80 0 1 1 40 74" stroke="#f7a06c" stroke-width="22" fill="none" stroke-linecap="round" opacity=".7"/>
        ${[0, 1, 2, 3, 4, 5].map((k) => { const t = -2.6 + k * 0.62; return `<path d="M${f(Math.cos(t) * 58)} ${f(Math.sin(t) * 58)}L${f(Math.cos(t) * 102)} ${f(Math.sin(t) * 102)}" stroke="#b83f1d" stroke-width="3" opacity=".7"/>`; }).join("")}
        <path d="M40 74l26 22-6-34z" fill="#c43a18"/>
        <path d="M-60-24A70 70 0 0 1 10-74" stroke="#fff" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/></g>`;
    }
    for (let i = 0; i < 30; i++) s += `<path d="${blob(R, 9, 6, .4)}" transform="translate(${f(500 + (R() - .5) * 560)} ${f(500 + (R() - .5) * 560)})" fill="#e9b45c"/>`;
    s += chiliRings(R, 10, 500, 500, 280) + cilantro(R, 6, 500, 500, 260);
    return s;
  },

  "garlic-greens"(id) {
    const R = rng(127);
    let s = plate(id, { band: "#73734d" });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.283;
      s += `<g transform="translate(500 500) rotate(${f(a * 57.3)}) translate(40 0)" filter="url(#cast-${id})">
        <path d="M120-58C230-90 330-50 350 0 330 50 230 90 120 58Z" fill="#2f7d2a"/>
        <path d="M120-58C230-90 330-50 350 0L120 0Z" fill="#3d9535"/>
        <path d="M120-58C60-46 10-24 0 0 10 24 60 46 120 58Z" fill="#e4edc6"/>
        <path d="M0 0H330" stroke="#cfe0a0" stroke-width="7"/>
        <path d="M180-10l50-40M240-6l50-30M200 12l50 34M260 8l44 26" stroke="#1f5c1c" stroke-width="3"/>
        <ellipse cx="60" cy="-16" rx="40" ry="8" fill="#fff" opacity=".55" filter="url(#blur2-${id})"/></g>`;
    }
    s += oilSheen(id, R, 30, 500, 500, 320);
    for (let i = 0; i < 40; i++) s += `<path d="${blob(R, 8, 6, .4)}" transform="translate(${f(500 + (R() - .5) * 480)} ${f(500 + (R() - .5) * 480)})" fill="#f1c56d"/>`;
    return s;
  },

  "sesame-balls"(id) {
    const R = rng(139);
    let s = plate(id, { band: "#211d1a" });
    const pos = [[380, 390], [620, 390], [500, 590], [330, 620], [670, 620]];
    pos.forEach(([x, y]) => {
      s += `<g transform="translate(${x} ${y})" filter="url(#cast-${id})"><circle r="102" fill="#c47a26"/><circle r="102" fill="url(#dome-${id})"/>
        ${sesame(R, 90, 0, 0, 96, "#f6e8c2")}<ellipse cx="-34" cy="-40" rx="34" ry="16" transform="rotate(-35 -34 -40)" fill="#fff" opacity=".45" filter="url(#blur2-${id})"/></g>`;
    });
    for (let i = 0; i < 60; i++) s += `<circle cx="${f(500 + (R() - .5) * 600)}" cy="${f(500 + (R() - .5) * 600)}" r="${f(1 + R() * 2.5)}" fill="#fff" opacity=".9"/>`;
    return s;
  },

  "mango-pudding"(id) {
    const R = rng(149);
    let s = plate(id, { band: "#f5be36" });
    s += `<g filter="url(#cast-${id})"><circle cx="500" cy="500" r="240" fill="#f5ae22"/></g>
      <circle cx="500" cy="500" r="240" fill="url(#dome-${id})"/>
      <circle cx="500" cy="500" r="200" fill="#ffc94a" opacity=".45" filter="url(#blur14-${id})"/>
      <path d="M260 520c60 40 160 70 250 40s170-20 230 10" stroke="#fffaf0" stroke-width="22" fill="none" stroke-linecap="round" opacity=".92"/>
      <path d="M300 600c70 20 150 30 220 6s130-10 170 8" stroke="#fffaf0" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="470" cy="430" r="44" fill="#fffaf0"/><circle cx="470" cy="430" r="28" fill="none" stroke="#efe2c8" stroke-width="6"/><circle cx="470" cy="430" r="12" fill="#efe2c8"/>`;
    for (let i = 0; i < 9; i++) {
      const a = R() * 6.283, d = 150 + R() * 70;
      s += `<g transform="translate(${f(500 + Math.cos(a) * d)} ${f(500 + Math.sin(a) * d)}) rotate(${f(R() * 90)})" filter="url(#cast-${id})"><rect x="-24" y="-24" width="48" height="48" rx="9" fill="#f9a820"/><rect x="-16" y="-18" width="20" height="10" rx="5" fill="#ffe08a"/></g>`;
    }
    s += `<g transform="translate(590 410) rotate(-30)" filter="url(#cast-${id})"><path d="M0 0c30-40 90-40 110 0-30 30-80 30-110 0z" fill="#3c8a33"/><path d="M0 0h104" stroke="#a6d47c" stroke-width="3"/>
      <path d="M0 0c-10-50 30-90 70-90 6 40-30 80-70 90z" fill="#4c9d3c" transform="rotate(30)"/></g>`;
    for (let i = 0; i < 14; i++) s += `<circle cx="${f(500 + (R() - .5) * 380)}" cy="${f(500 + (R() - .5) * 380)}" r="5" fill="#2a1a12"/>`;
    return s;
  },
};

function dishSVG(key) {
  const id = key.replace(/[^a-z0-9]/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">${defs(id)}${DISHES[key](id)}</svg>`;
}

/* ---------- table: outer stationary top + rotating lazy susan ---------- */
function tableSVG() {
  const id = "tbl";
  const R = rng(7);
  let settings = "";
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.283 + 0.3927, x = 1000 + Math.cos(a) * 880, y = 1000 + Math.sin(a) * 880;
    settings += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a * 57.3 + 90)})">
      <g filter="url(#cast-${id})"><circle r="62" fill="url(#porcelain-${id})"/></g><circle r="62" fill="none" stroke="#9e1828" stroke-width="3"/><circle r="40" fill="#f1e8da"/>
      <g filter="url(#cast-${id})"><rect x="78" y="-70" width="10" height="150" rx="4" fill="#211d1a"/><rect x="94" y="-70" width="10" height="150" rx="4" fill="#211d1a"/>
      <rect x="74" y="48" width="34" height="14" rx="6" fill="#9e1828"/></g>
      <g transform="translate(-92 -28)" filter="url(#cast-${id})"><circle r="30" fill="#f6f0e5"/><circle r="22" fill="#b48a3c"/><circle r="22" fill="url(#dome-${id})"/></g></g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 2000" width="2000" height="2000">${defs(id)}
  <defs>
    <radialGradient id="wood" cx=".44" cy=".4" r=".7"><stop offset="0" stop-color="#5c3420"/><stop offset=".75" stop-color="#3e2316"/><stop offset="1" stop-color="#26150d"/></radialGradient>
    <filter id="woodgrain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".0025 .06" numOctaves="3" seed="4"/>
      <feColorMatrix type="matrix" values="0 0 0 0 .1  0 0 0 0 .05  0 0 0 0 .02  0 0 0 1.4 -.45"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
    <filter id="tblshadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="26"/></filter>
  </defs>
  <circle cx="1030" cy="1050" r="975" fill="#1a0d08" opacity=".45" filter="url(#tblshadow)"/>
  <circle cx="1000" cy="1000" r="980" fill="url(#wood)"/>
  <circle cx="1000" cy="1000" r="980" fill="#000" filter="url(#woodgrain)" opacity=".9"/>
  <circle cx="1000" cy="1000" r="972" fill="none" stroke="#a8724a" stroke-width="5" opacity=".55"/>
  <circle cx="1000" cy="1000" r="955" fill="none" stroke="#1d0f09" stroke-width="3" opacity=".6"/>
  <path d="M260 560A830 830 0 0 1 760 120" stroke="#f3c48e" stroke-width="22" stroke-linecap="round" fill="none" opacity=".12" filter="url(#blur14-${id})"/>
  ${settings}
  </svg>`;
}
function susanSVG() {
  const id = "sus";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 2000" width="2000" height="2000">${defs(id)}
  <defs>
    <radialGradient id="swood" cx=".44" cy=".4" r=".7"><stop offset="0" stop-color="#8a5634"/><stop offset=".8" stop-color="#6b3f24"/><stop offset="1" stop-color="#4d2b18"/></radialGradient>
    <filter id="sgrain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".002 .05" numOctaves="3" seed="12"/>
      <feColorMatrix type="matrix" values="0 0 0 0 .12  0 0 0 0 .06  0 0 0 0 .02  0 0 0 1.3 -.4"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
    <filter id="sshadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <circle cx="1020" cy="1030" r="770" fill="#120804" opacity=".55" filter="url(#sshadow)"/>
  <circle cx="1000" cy="1000" r="770" fill="url(#swood)"/>
  <circle cx="1000" cy="1000" r="770" fill="#000" filter="url(#sgrain)" opacity=".85"/>
  <circle cx="1000" cy="1000" r="762" fill="none" stroke="#d6a25a" stroke-width="9"/>
  <circle cx="1000" cy="1000" r="748" fill="none" stroke="#2a160c" stroke-width="3" opacity=".6"/>
  <circle cx="1000" cy="1000" r="300" fill="none" stroke="#d6a25a" stroke-width="3" opacity=".45"/>
  <circle cx="1000" cy="1000" r="286" fill="none" stroke="#d6a25a" stroke-width="1.5" opacity=".35" stroke-dasharray="3 14"/>
  ${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 6.283; return `<circle cx="${f(1000 + Math.cos(a) * 735)}" cy="${f(1000 + Math.sin(a) * 735)}" r="5" fill="#f3cf8a"/>`; }).join("")}
  <path d="M420 600A680 680 0 0 1 760 330" stroke="#ffe2b0" stroke-width="18" stroke-linecap="round" fill="none" opacity=".18" filter="url(#blur14-${id})"/>
  <!-- teapot centerpiece -->
  <g filter="url(#cast-${id})">
    <path d="M1150 1000c60 0 100-30 120-70" stroke="#efe6d6" stroke-width="26" fill="none" stroke-linecap="round"/>
    <path d="M850 990c-50-10-80 20-80 60" stroke="#efe6d6" stroke-width="22" fill="none" stroke-linecap="round"/>
    <circle cx="1000" cy="1000" r="160" fill="url(#porcelain-${id})"/>
  </g>
  <circle cx="1000" cy="1000" r="160" fill="none" stroke="#9e1828" stroke-width="6"/>
  <circle cx="1000" cy="1000" r="120" fill="none" stroke="#9e1828" stroke-width="2" stroke-dasharray="4 10"/>
  <circle cx="1000" cy="1000" r="62" fill="#f6f0e5" stroke="#cdbfa9" stroke-width="3"/>
  <circle cx="1000" cy="1000" r="22" fill="#9e1828"/>
  <ellipse cx="940" cy="930" rx="60" ry="22" transform="rotate(-35 940 930)" fill="#fff" opacity=".7" filter="url(#blur2-${id})"/>
  </svg>`;
}

/* ---------- floating ingredients (small, transparent) ---------- */
const INGREDIENTS = {
  "star-anise": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 120 120"><g fill="#7a3818" stroke="#4a1f0b" stroke-width="2">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 0C6-8 10-26 0-52-10-26-6-8 0 0Z"/>`).join("")}</g>${Array.from({ length: 8 }, (_, i) => `<ellipse transform="rotate(${i * 45}) translate(0 -26)" rx="4" ry="6" fill="#c98a4a"/>`).join("")}<circle r="7" fill="#4a1f0b"/></svg>`,
  chili: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"><path d="M20 30C40 6 110 8 140 26 116 46 50 52 20 30Z" fill="#b5121b"/><path d="M34 26C60 14 104 16 130 26" stroke="#f05a4f" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M20 30C12 24 6 16 8 6" stroke="#3f6b22" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 22c6-6 16-6 20 4" fill="#4f7f2a"/></svg>`,
  scallion: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 80 80"><circle r="24" fill="none" stroke="#4f8f2c" stroke-width="12"/><circle r="24" fill="none" stroke="#b9df82" stroke-width="4"/><circle r="11" fill="none" stroke="#7fb64a" stroke-width="3"/></svg>`,
  ginger: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100"><path d="M-36-10C-30-36 10-44 34-22 46 4 30 36 0 38-30 38-44 14-36-10Z" fill="#f0d79a" stroke="#c49a52" stroke-width="5"/>${Array.from({ length: 7 }, (_, i) => `<path transform="rotate(${i * 26 - 80})" d="M0 0L0 -26" stroke="#d9b56e" stroke-width="2"/>`).join("")}</svg>`,
  sesame: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 40 40"><path d="M0-15C9-10 9 8 0 15-9 8-9-10 0-15Z" fill="#f4e7c4" stroke="#a88552" stroke-width="1.5"/></svg>`,
  peppercorn: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 40 40"><circle r="13" fill="#7c2214"/><path d="M-9-4a10 10 0 0 1 14-6" stroke="#c4553a" stroke-width="3" fill="none"/><path d="M0-13v26" stroke="#4c1209" stroke-width="2"/></svg>`,
  garlic: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 80 80"><path d="M-20 26C-32 0-20-28 0-34 20-28 32 0 20 26 8 34-8 34-20 26Z" fill="#fbf4e6" stroke="#d7c4a2" stroke-width="3"/><path d="M0-34C4-14 4 10 0 30" stroke="#e5d4b4" stroke-width="3" fill="none"/></svg>`,
  leaf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60"><path d="M6 30C30 0 90 0 114 30 90 60 30 60 6 30Z" fill="#3f8a2e"/><path d="M8 30H112" stroke="#a6d47c" stroke-width="3"/><path d="M40 30l14-14M60 30l14-16M80 30l12-12M40 30l14 14M60 30l14 16M80 30l12 12" stroke="#2c6a1f" stroke-width="2"/></svg>`,
};

module.exports = { DISHES, dishSVG, tableSVG, susanSVG, INGREDIENTS };
