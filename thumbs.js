/* Animated SVG thumbnails for project & talk cards.
   Each art is drawn in a 320x200 box over the card's gradient.
   Animation classes (.a-*) are defined in index.html and pause under prefers-reduced-motion. */
window.THUMBS = (() => {
  const W = 'rgba(255,255,255,';
  const svg = (inner) =>
    `<svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;

  // --- HalmTDH: wheat heads under YOLO boxes with a scan line
  const ear = (x, y, s, r) => {
    let g = `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">`;
    g += `<path d="M0 0 C2 40 4 80 2 120" stroke="${W}.75)" stroke-width="2.4" fill="none"/>`;
    for (let i = 0; i < 7; i++) {
      const yy = i * 7;
      g += `<ellipse cx="-5" cy="${yy}" rx="4.2" ry="7" transform="rotate(-25 -5 ${yy})" fill="#f6d79a"/>`;
      g += `<ellipse cx="5" cy="${yy + 3}" rx="4.2" ry="7" transform="rotate(25 5 ${yy + 3})" fill="#f3c97a"/>`;
      g += `<path d="M-6 ${yy - 6} l-8 -14 M6 ${yy - 3} l8 -14" stroke="#f6d79a" stroke-width="1"/>`;
    }
    return g + '</g>';
  };
  const box = (x, y, w, h, lbl, c, d) =>
    `<g class="a-pop" style="animation-delay:${d}s"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${c}" stroke-width="2.2"/>
     <rect x="${x - 1}" y="${y - 15}" width="${lbl.length * 6.4 + 10}" height="14" rx="2" fill="${c}"/>
     <text x="${x + 4}" y="${y - 4.5}" font-family="Space Mono,monospace" font-size="9.5" fill="#2b2721" font-weight="700">${lbl}</text></g>`;
  const halm = svg(`
    <path d="M0 175 Q80 160 160 172 T320 168 V200 H0z" fill="${W}.12)"/>
    ${ear(70, 62, 0.95, -8)}${ear(150, 44, 1.05, 4)}${ear(232, 70, 0.9, 10)}${ear(285, 92, 0.7, -6)}
    ${box(48, 48, 46, 66, 'head .94', '#ffe08a', 0.2)}${box(130, 30, 48, 70, 'head .97', '#9ff0c8', 0.9)}
    ${box(216, 56, 46, 62, 'head .91', '#ffb3c7', 1.6)}
    <g class="a-scan"><rect x="0" y="0" width="320" height="2" fill="${W}.9)"/><rect x="0" y="-30" width="320" height="30" fill="url(#hscan)"/></g>
    <defs><linearGradient id="hscan" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient></defs>
    <text x="300" y="190" text-anchor="end" font-family="Space Mono,monospace" font-size="10" fill="${W}.8)">count: 3 heads</text>`);

  // --- IBIS 3D: four cameras converging on a plant, rotating capture ring
  const cam = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">
     <rect x="-14" y="-10" width="28" height="20" rx="4" fill="#fff"/><circle cx="0" cy="0" r="6" fill="#22406f"/><circle cx="0" cy="0" r="2.6" fill="#7fb0ff"/>
     <rect x="-6" y="-14" width="12" height="5" rx="1.5" fill="#fff"/></g>`;
  const ibis = svg(`
    <g class="a-spin" style="transform-origin:160px 104px"><ellipse cx="160" cy="104" rx="118" ry="72" fill="none" stroke="${W}.35)" stroke-width="1.5" stroke-dasharray="4 7"/></g>
    <g stroke="${W}.55)" stroke-width="1.2" class="a-dash" stroke-dasharray="3 5">
      <path d="M54 52 L148 96"/><path d="M266 52 L172 96"/><path d="M54 160 L148 118"/><path d="M266 160 L172 118"/></g>
    <g class="a-flash"><circle cx="160" cy="104" r="44" fill="${W}.08)"/></g>
    <path d="M140 150 h40 l-5 28 h-30z" fill="#e3a67a"/><rect x="136" y="145" width="48" height="8" rx="2" fill="#c98d64"/>
    <g class="a-sway" style="transform-origin:160px 146px">
      <path d="M160 146 V86" stroke="#7fe0a1" stroke-width="3" fill="none"/>
      <path d="M160 120 C140 116 128 102 130 92 C146 94 158 106 160 120z" fill="#7fe0a1"/>
      <path d="M160 108 C178 104 190 90 188 80 C172 82 162 94 160 108z" fill="#5fcf8a"/>
      <path d="M160 90 C150 84 146 72 150 64 C160 70 163 80 160 90z" fill="#9ff0c8"/></g>
    ${cam(54, 52, 25)}${cam(266, 52, -25)}${cam(54, 160, -25)}${cam(266, 160, 25)}
    <g font-family="Space Mono,monospace" font-size="9" fill="${W}.85)"><text x="20" y="190">cam 1–4</text><text x="300" y="190" text-anchor="end">pot #0427 ✓</text></g>`);

  // --- Plant Tamagotchi: a happy pot with a face, bubbles of sensor data, water drops
  const tama = svg(`
    <g class="a-float"><g transform="translate(160 0)">
      <path d="M-46 112 h92 l-10 66 h-72z" fill="#f5b38a"/><rect x="-52" y="102" width="104" height="16" rx="5" fill="#e8965f"/>
      <circle cx="-17" cy="140" r="5" fill="#2b2721"/><circle cx="17" cy="140" r="5" fill="#2b2721"/>
      <circle cx="-15" cy="138" r="1.6" fill="#fff"/><circle cx="19" cy="138" r="1.6" fill="#fff"/>
      <path d="M-10 153 Q0 162 10 153" stroke="#2b2721" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="-30" cy="152" rx="7" ry="4" fill="#ff8a8a" opacity=".6"/><ellipse cx="30" cy="152" rx="7" ry="4" fill="#ff8a8a" opacity=".6"/>
      <path d="M0 102 V60" stroke="#9ff0a8" stroke-width="3.5"/>
      <path d="M0 80 C-26 78 -40 60 -36 46 C-16 48 -2 62 0 80z" fill="#9ff0a8"/>
      <path d="M0 70 C22 66 34 50 32 38 C14 40 2 54 0 70z" fill="#c7f7b0"/></g></g>
    <g font-family="Space Mono,monospace" font-size="10" font-weight="700">
      <g class="a-bob" style="animation-delay:0s"><rect x="26" y="40" width="74" height="22" rx="11" fill="#fff"/><text x="63" y="55" text-anchor="middle" fill="#256b3c">🌡 23.4°C</text></g>
      <g class="a-bob" style="animation-delay:.7s"><rect x="222" y="34" width="76" height="22" rx="11" fill="#fff"/><text x="260" y="49" text-anchor="middle" fill="#256b3c">💧 soil 41%</text></g>
      <g class="a-bob" style="animation-delay:1.4s"><rect x="230" y="128" width="70" height="22" rx="11" fill="#fff"/><text x="265" y="143" text-anchor="middle" fill="#256b3c">☀ 820 lx</text></g>
      <g class="a-bob" style="animation-delay:2.1s"><rect x="20" y="132" width="78" height="22" rx="11" fill="#fff"/><text x="59" y="147" text-anchor="middle" fill="#256b3c">mood: happy</text></g></g>
    <g fill="#bfe6ff"><path class="a-drop" style="animation-delay:0s" d="M140 10 q5 8 0 12 q-5 -4 0 -12z"/><path class="a-drop" style="animation-delay:.6s" d="M176 6 q5 8 0 12 q-5 -4 0 -12z"/><path class="a-drop" style="animation-delay:1.2s" d="M158 2 q5 8 0 12 q-5 -4 0 -12z"/></g>`);

  // --- Shear: head with strand hair, clipper sweeping along a dashed toolpath
  let strands = '';
  for (let i = 0; i < 26; i++) {
    const a = Math.PI * (0.1 + 0.8 * i / 25), cx = 160 - 54 * Math.cos(a), cy = 108 - 58 * Math.sin(a);
    const len = 14 + (i % 3) * 5, dx = -Math.cos(a) * len, dy = -Math.sin(a) * len;
    strands += `<path class="a-wave" style="animation-delay:${(i % 5) * 0.2}s;transform-origin:${cx}px ${cy}px" d="M${cx.toFixed(1)} ${cy.toFixed(1)} q${(dx * 0.6 + 4).toFixed(1)} ${(dy * 0.4).toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)}" stroke="#2b1d3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  }
  const shear = svg(`
    <ellipse cx="160" cy="112" rx="56" ry="64" fill="#e9c3a3"/>
    <path d="M104 104 C104 54 216 54 216 104 C206 80 114 80 104 104z" fill="#3a2a4f"/>
    ${strands}
    <path id="tp" d="M98 108 C96 40 224 40 222 108" fill="none" stroke="#ffe08a" stroke-width="1.6" stroke-dasharray="4 5" class="a-dash"/>
    <g class="a-clip"><g transform="translate(-15 -9)"><rect width="30" height="18" rx="5" fill="#fff"/><rect x="2" y="13" width="26" height="5" rx="1" fill="#ffe08a"/>
      <path d="M4 18 v4 M9 18 v4 M14 18 v4 M19 18 v4 M24 18 v4" stroke="#fff" stroke-width="1.5"/></g></g>
    <path d="M18 196 L48 140 L86 118 L104 96" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".9"/>
    <circle cx="48" cy="140" r="7" fill="#d9c6f0"/><circle cx="86" cy="118" r="6" fill="#d9c6f0"/>
    <g font-family="Space Mono,monospace" font-size="9" fill="${W}.85)"><text x="300" y="186" text-anchor="end">guard 12 mm · F 2.1 N</text></g>`);

  // --- IWMMA talk: slide frame with a spiral toolpath over a scalp and a VLA token stream
  const iwmma = svg(`
    <rect x="34" y="26" width="252" height="142" rx="10" fill="${W}.1)" stroke="${W}.5)" stroke-width="1.5"/>
    <rect x="34" y="26" width="252" height="16" rx="8" fill="${W}.18)"/><circle cx="46" cy="34" r="3" fill="#ff8aa8"/><circle cx="56" cy="34" r="3" fill="#ffe08a"/><circle cx="66" cy="34" r="3" fill="#9ff0c8"/>
    <ellipse cx="112" cy="112" rx="50" ry="44" fill="${W}.12)"/>
    <path class="a-draw" d="M112 112 m0 -6 a6 6 0 1 1 -0.1 0 m0 -8 a14 14 0 1 1 -0.1 0 m0 -8 a22 22 0 1 1 -0.1 0 m0 -8 a30 30 0 1 1 -0.1 0" fill="none" stroke="#ffd1df" stroke-width="2" stroke-dasharray="380" />
    <g font-family="Space Mono,monospace" font-size="10" font-weight="700">
      <g class="a-type" style="animation-delay:0s"><rect x="182" y="62" width="88" height="18" rx="4" fill="#fff"/><text x="190" y="75" fill="#6e2440">see → scalp</text></g>
      <g class="a-type" style="animation-delay:.6s"><rect x="182" y="88" width="88" height="18" rx="4" fill="#fff"/><text x="190" y="101" fill="#6e2440">plan → path</text></g>
      <g class="a-type" style="animation-delay:1.2s"><rect x="182" y="114" width="88" height="18" rx="4" fill="#ffd1df"/><text x="190" y="127" fill="#6e2440">act → cut ✂</text></g></g>
    <text x="160" y="190" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" fill="${W}.85)">IWMMA 2026 · vision-language-action</text>`);

  // --- WheatSeg: tile grid of masks with TP / FP / FN colouring and a sliding IoU readout
  let tiles = '';
  const cols = ['#fff3c4', '#9ff0c8', '#ff9fb2', '#fff3c4', '#9ff0c8', '#fff3c4'];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    const x = 30 + c * 44, y = 22 + r * 38, k = (r * 7 + c * 3) % 6;
    tiles += `<rect class="a-tile" style="animation-delay:${((r + c) * 0.18).toFixed(2)}s" x="${x}" y="${y}" width="38" height="32" rx="5" fill="${cols[k]}" opacity=".9"/>`;
    if (k === 1) tiles += `<path d="M${x + 8} ${y + 26} q8 -22 22 -20" stroke="#4d7a2a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  const wheatseg = svg(`${tiles}
    <g transform="translate(206 168)"><rect width="96" height="22" rx="11" fill="#2b2721"/>
      <text x="48" y="15" text-anchor="middle" font-family="Space Mono,monospace" font-size="10.5" fill="#ffe08a" font-weight="700">IoU 0.87</text></g>
    <g font-family="Space Mono,monospace" font-size="9" fill="#2b2721"><circle cx="34" cy="180" r="5" fill="#9ff0c8"/><text x="43" y="183">TP</text>
      <circle cx="72" cy="180" r="5" fill="#ff9fb2"/><text x="81" y="183">FP</text><circle cx="110" cy="180" r="5" fill="#fff3c4"/><text x="119" y="183">bg</text></g>`);

  // --- LeafCast: noise → Generator → leaf vs Discriminator, plus growth sequence
  let noise = '';
  for (let i = 0; i < 25; i++) noise += `<rect x="${24 + (i % 5) * 9}" y="${56 + Math.floor(i / 5) * 9}" width="8" height="8" fill="#fff" opacity="${(0.15 + ((i * 37) % 10) / 12).toFixed(2)}" class="a-flick" style="animation-delay:${(i % 7) * 0.15}s"/>`;
  const leafG = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 22 C-14 14 -16 -6 0 -22 C16 -6 14 14 0 22z" fill="#9ff0c8"/><path d="M0 22 V-18" stroke="#24564f" stroke-width="1.6"/></g>`;
  const leafcast = svg(`${noise}
    <path d="M76 78 H108" stroke="#fff" stroke-width="2" class="a-dash" stroke-dasharray="4 4"/>
    <g><rect x="110" y="58" width="44" height="40" rx="10" fill="#fff"/><text x="132" y="84" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="800" font-size="18" fill="#24564f">G</text></g>
    <path d="M156 78 H184" stroke="#fff" stroke-width="2" class="a-dash" stroke-dasharray="4 4"/>
    <g class="a-pulse" style="transform-origin:206px 78px">${leafG(206, 78, 1.1)}</g>
    <path d="M230 78 H254" stroke="#fff" stroke-width="2" class="a-dash" stroke-dasharray="4 4"/>
    <g><rect x="256" y="58" width="44" height="40" rx="10" fill="#2b2721"/><text x="278" y="84" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="800" font-size="18" fill="#9ff0c8">D</text></g>
    <text x="278" y="114" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" fill="#fff" class="a-blink">real?</text>
    <path d="M30 170 H290" stroke="${W}.35)"/>
    ${[0, 1, 2, 3, 4].map(i => `<g class="a-grow" style="animation-delay:${i * 0.35}s;transform-origin:${50 + i * 55}px 170px">${leafG(50 + i * 55, 170 - 10 - i * 3, 0.4 + i * 0.14)}</g>`).join('')}
    <text x="30" y="190" font-family="Space Mono,monospace" font-size="9" fill="${W}.85)">t → t+5 days</text>`);

  // --- HTMLab: code editor on the left, live preview building up on the right
  const htmlab = svg(`
    <rect x="22" y="28" width="150" height="148" rx="10" fill="#2b2721"/>
    <circle cx="36" cy="40" r="3.5" fill="#ff8a8a"/><circle cx="47" cy="40" r="3.5" fill="#ffe08a"/><circle cx="58" cy="40" r="3.5" fill="#9ff0c8"/>
    <g font-family="Space Mono,monospace" font-size="10.5">
      <text x="34" y="66" fill="#e8963f">&lt;h1&gt;<tspan fill="#fff">Hello</tspan>&lt;/h1&gt;</text>
      <text x="34" y="86" fill="#e8963f">&lt;div <tspan fill="#9ff0c8">class</tspan>=<tspan fill="#ffe08a">"box"</tspan>&gt;</text>
      <text x="46" y="106" fill="#fff">CSS is fun</text>
      <text x="34" y="126" fill="#e8963f">&lt;/div&gt;</text>
      <text x="34" y="150" fill="#9ff0c8">.box{<tspan fill="#fff">radius:12px</tspan>}</text>
      <rect x="148" y="141" width="7" height="12" fill="#ffe08a" class="a-blink"/></g>
    <path d="M178 102 h14 l-5 -5 m5 5 l-5 5" stroke="#fff" stroke-width="2" fill="none" class="a-nudge"/>
    <rect x="198" y="28" width="104" height="148" rx="10" fill="#fff"/>
    <rect x="210" y="44" width="62" height="10" rx="3" fill="#2b2721" class="a-type" style="animation-delay:.2s"/>
    <rect x="210" y="66" width="80" height="44" rx="12" fill="#e8963f" class="a-type" style="animation-delay:.8s"/>
    <rect x="218" y="82" width="48" height="6" rx="3" fill="#fff" class="a-type" style="animation-delay:1.2s"/>
    <rect x="210" y="122" width="80" height="6" rx="3" fill="#f0e2c8"/><rect x="210" y="134" width="60" height="6" rx="3" fill="#f0e2c8"/><rect x="210" y="146" width="70" height="6" rx="3" fill="#f0e2c8"/>`);

  // --- Neural nets (easyNNR + NN workshop): layered network with signals travelling
  const net = (label, accent) => {
    const L = [[60, [60, 100, 140]], [130, [44, 78, 112, 146]], [200, [44, 78, 112, 146]], [266, [84, 116]]];
    let e = '', n = '';
    for (let l = 0; l < L.length - 1; l++) for (const a of L[l][1]) for (const b of L[l + 1][1])
      e += `<path d="M${L[l][0]} ${a} L${L[l + 1][0]} ${b}" stroke="${W}.28)" stroke-width="1"/>`;
    let pulses = '';
    [[60, 60, 130, 78, 200, 112, 266, 84], [60, 140, 130, 146, 200, 78, 266, 116], [60, 100, 130, 44, 200, 146, 266, 116]].forEach((p, i) => {
      pulses += `<path d="M${p[0]} ${p[1]} L${p[2]} ${p[3]} L${p[4]} ${p[5]} L${p[6]} ${p[7]}" stroke="${accent}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-dasharray="18 300" class="a-signal" style="animation-delay:${i * 0.7}s"/>`;
    });
    L.forEach(([x, ys], li) => ys.forEach((y, i) => {
      n += `<circle cx="${x}" cy="${y}" r="9" fill="${li === 3 ? accent : '#fff'}" class="a-node" style="animation-delay:${(li * 0.3 + i * 0.12).toFixed(2)}s;transform-origin:${x}px ${y}px"/>`;
    }));
    return svg(`${e}${pulses}${n}<text x="160" y="186" text-anchor="middle" font-family="Space Mono,monospace" font-size="10" fill="${W}.85)">${label}</text>`);
  };

  // --- Strand Hair Simulator: long wavy strands swaying in wind, cursor dragging a lock
  let locks = '';
  const hc = ['#3a2416', '#5a3a22', '#7a5130', '#2b1a10'];
  for (let i = 0; i < 22; i++) {
    const a = Math.PI * (0.05 + 0.9 * i / 21), rx = 150 - 44 * Math.cos(a), ry = 84 - 46 * Math.sin(a);
    const side = rx < 150 ? -1 : 1, len = 70 + (i % 4) * 14;
    const ex = rx + side * (18 + (i % 3) * 8), ey = ry + len;
    locks += `<path class="a-wave" style="animation-delay:${(i % 6) * 0.18}s;transform-origin:${rx.toFixed(1)}px ${ry.toFixed(1)}px"
      d="M${rx.toFixed(1)} ${ry.toFixed(1)} C${(rx + side * 26).toFixed(1)} ${(ry + len * 0.3).toFixed(1)} ${(rx - side * 10).toFixed(1)} ${(ry + len * 0.62).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}"
      stroke="${hc[i % 4]}" stroke-width="${(2 + (i % 3) * 0.8).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  }
  const hairsim = svg(`
    <g stroke="${W}.5)" stroke-width="1.6" stroke-linecap="round" fill="none">
      <path class="a-wind" d="M210 50 h60 q12 0 12 -10"/><path class="a-wind" style="animation-delay:.5s" d="M222 80 h70"/><path class="a-wind" style="animation-delay:1s" d="M206 110 h54 q10 0 10 8"/></g>
    <g class="a-sway" style="transform-origin:150px 190px">
      ${locks}
      <ellipse cx="150" cy="96" rx="40" ry="48" fill="#f0c7a6"/>
      <path d="M106 96 C102 40 198 40 194 96 C186 66 114 66 106 96z" fill="#4a2e1a"/>
      <g class="a-blinkeye"><ellipse cx="136" cy="100" rx="4" ry="5" fill="#2b2721"/><ellipse cx="164" cy="100" rx="4" ry="5" fill="#2b2721"/></g>
      <path d="M140 122 Q150 129 160 122" stroke="#b0566a" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
    <g class="a-drag"><path d="M0 0 v18 l5 -5 l4 9 l4 -2 l-4 -9 h7z" fill="#fff" stroke="#2b2721" stroke-width="1.2" transform="translate(222 140)"/></g>
    <g font-family="Space Mono,monospace" font-size="9" fill="${W}.88)"><text x="18" y="190">12k strands · 60 fps</text><text x="302" y="190" text-anchor="end">wind ▸ 0.6</text></g>`);

  // --- Robotic haircutting: ring gantry with clipper carriage, camera scan beam, error heat map
  let heat = '';
  const hcol = ['#ff6b6b', '#ffd166', '#7ae582', '#ffd166', '#ff6b6b', '#7ae582', '#7ae582', '#ffd166', '#ff6b6b', '#7ae582'];
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * (0.16 + 0.68 * i / 9), x = 150 - 44 * Math.cos(a), y = 112 - 46 * Math.sin(a);
    heat += `<circle class="a-heat" style="animation-delay:${(i * 0.27).toFixed(2)}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${hcol[i]}"/>`;
  }
  const robocut = svg(`
    <defs><linearGradient id="scan" x1="1" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9ff0ff" stop-opacity=".55"/><stop offset="1" stop-color="#9ff0ff" stop-opacity="0"/></linearGradient></defs>
    <path d="M70 168 V112 A80 80 0 0 1 230 112 V168" fill="none" stroke="${W}.9)" stroke-width="7" stroke-linecap="round"/>
    <path d="M70 168 V112 A80 80 0 0 1 230 112 V168" fill="none" stroke="#183f4c" stroke-width="1.5" stroke-dasharray="2 6"/>
    <rect x="56" y="166" width="28" height="10" rx="3" fill="#fff"/><rect x="216" y="166" width="28" height="10" rx="3" fill="#fff"/>
    <ellipse cx="150" cy="120" rx="50" ry="58" fill="#f0c7a6"/>
    <path d="M98 116 C92 46 208 46 202 116 C194 78 106 78 98 116z" fill="#3a2a22"/>
    ${heat}
    <g class="a-sweep" style="transform-origin:282px 34px"><path d="M282 34 L190 70 L214 112 z" fill="url(#scan)"/></g>
    <rect x="266" y="22" width="34" height="24" rx="5" fill="#fff"/><circle cx="283" cy="34" r="7" fill="#183f4c"/><circle cx="283" cy="34" r="3" fill="#9ff0ff"/>
    <g class="a-clip2"><g transform="translate(-14 -10)"><rect width="28" height="20" rx="5" fill="#ffe08a"/><rect x="6" y="15" width="16" height="7" rx="2" fill="#fff"/></g></g>
    <g font-family="Space Mono,monospace" font-size="9" fill="${W}.9)"><text x="18" y="190">scan 3 · err 2.1 mm</text><text x="302" y="190" text-anchor="end">F 2.1 N · safe ●</text></g>`);

  return {
    hairsim, robocut,
    halm, ibis, tama, shear, iwmma, wheatseg, leafcast, htmlab,
    easynnr: net('fit_easy_nnr(y ~ ., data)', '#ffe08a'),
    nn: net('input → hidden → output', '#e8963f'),
  };
})();
