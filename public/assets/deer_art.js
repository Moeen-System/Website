// Copied unchanged from the App repository, brand/art/art.js. Change the drawings there and copy the file again.
// Deer living art: generative drawings that move, for posts, article headers, the website and video.
// One classic script, no dependencies, no network. Every drawing is a pure function of time, so it loops
// smoothly in a browser and renders frame by frame for export (`pnpm brand:art`).
//
//   <canvas data-deer-art="dither_waves" data-theme="dark"></canvas>
//   <script src="art.js"></script>
//
// Themes: "dark", "light" and "blue". Motion stops when the viewer asks for reduced motion or the canvas
// leaves the screen. DEER_ART.draw(canvas, name, seconds, { theme }) draws one still frame.
(() => {
  const PALETTES = {
    dark: { ground: '#0A0A0A', ink: '#FAFAFA', quiet: '#A3A3A3', line: '#737373', soft: '#3A3A3A', accent: '#266DF0' },
    light: { ground: '#FFFFFF', ink: '#0A0A0A', quiet: '#737373', line: '#A3A3A3', soft: '#D4D4D4', accent: '#266DF0' },
    blue: { ground: '#266DF0', ink: '#FFFFFF', quiet: 'rgba(255,255,255,.78)', line: 'rgba(255,255,255,.55)', soft: 'rgba(255,255,255,.3)', accent: '#FFFFFF' },
  };
  // The supplied mark's outline (brand/logo/mark_black.svg, 492 x 651), used only to read its shape.
  const MARK = { width: 492, height: 651, path: 'M309.6 0L482.4 115.2L450 175.2C495.6 260.4 512.4 362.4 454.8 488.4L406.8 594C330 631.2 216 650.4 153.6 650.4C55.2 650.4 0 603.6 0 500.4C0 466.8 6 387.6 13.2 324H63.6C79.2 387.6 74.4 423.6 183.6 423.6C228 423.6 332.4 417.6 393.6 412.8C399.6 354 312 295.2 189.6 196.8L261.6 0H309.6Z' };
  const TAU = Math.PI * 2;
  const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

  /** Repeatable value noise in 2D, 0 to 1. */
  const hash = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = smooth(x - ix), fy = smooth(y - iy);
    return mix(mix(hash(ix, iy), hash(ix + 1, iy), fx), mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), fx), fy);
  }
  const fbm = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 5.2, y * 2.1 + 1.3) * 0.3 + noise(x * 4.3 + 9.1, y * 4.3 + 7.7) * 0.15;

  // ---------------------------------------------------------------- drawings
  // Each: (g, W, H, t, P, u) where g is the 2D context, t is seconds, P the palette, u a hundredth of the canvas scale.

  const DRAWINGS = {
    /** Layers of water drawn as dithered dashes: activity that never stops. */
    dither_waves(g, W, H, t, P, u) {
      const cw = Math.max(4, u * 0.62), ch = Math.max(3, u * 0.42), cols = Math.ceil(W / cw), rows = Math.ceil(H / ch);
      g.fillStyle = P.ink;
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        const x = col / cols, y = row / rows;
        let level = 0;
        for (let layer = 0; layer < 6; layer++) {
          const edge = 0.2 + layer * 0.13 + Math.sin(x * (3 + layer * 1.3) + t * (0.35 + layer * 0.09) + layer * 1.7) * 0.05 + Math.sin(x * (9 - layer) - t * 0.22 + layer) * 0.02 + (noise(x * 6 + layer * 9, t * 0.15 + layer) - 0.5) * 0.05;
          if (y > edge) level += 0.15;
        }
        level *= 0.3 + 0.7 * noise(x * 9 + t * 0.3, y * 22 - t * 0.1);
        if (level <= BAYER[(row % 4) * 4 + (col % 4)]) continue;
        const run = 0.35 + hash(col, row) * 0.65;
        g.globalAlpha = 0.35 + level * 0.65;
        g.fillRect(col * cw, row * ch, cw * run, Math.max(1, ch * 0.34));
      }
      g.globalAlpha = 1;
    },
    /** The 2:1 floor of the product scenes with a wave passing under it. */
    tile_wave(g, W, H, t, P, u) {
      const tw = u * 7.2, th = tw / 2, cols = Math.ceil(W / tw) + 3, rows = Math.ceil(H / (th / 2)) + 6;
      g.lineWidth = Math.max(1, u * 0.085); g.lineJoin = 'round';
      for (let row = -2; row < rows; row++) for (let col = -2; col < cols; col++) {
        const cx = col * tw + (row % 2 ? tw / 2 : 0), base = row * (th / 2);
        const reach = Math.hypot((cx - W * 0.55) / W, (base - H * 0.6) / H * 1.6);
        const lift = Math.max(0, Math.sin(reach * 9 - t * 0.9)) ** 2 * u * 3.2 * clamp(1.15 - reach * 1.1);
        const cy = base - lift, inset = 0.86;
        const diamond = (dy) => { g.beginPath(); g.moveTo(cx, cy + dy - th / 2 * inset); g.lineTo(cx + tw / 2 * inset, cy + dy); g.lineTo(cx, cy + dy + th / 2 * inset); g.lineTo(cx - tw / 2 * inset, cy + dy); g.closePath(); };
        const fade = clamp(1.25 - (base / H) * 0.2) * clamp((base / H) * 2.2);
        if (lift > u * 0.3) { for (let echo = 3; echo >= 1; echo--) { diamond((lift / 3) * echo); g.strokeStyle = P.soft; g.globalAlpha = fade * (0.5 - echo * 0.12); g.stroke(); } }
        diamond(0); g.fillStyle = P.ground; g.globalAlpha = 1; g.fill();
        g.strokeStyle = lift > u * 0.3 ? P.ink : P.line; g.globalAlpha = fade * (lift > u * 0.3 ? 0.9 : 0.6); g.stroke(); g.globalAlpha = fade;
        g.fillStyle = lift > u * 1.6 ? P.ink : P.line; g.beginPath(); g.arc(cx, cy, Math.max(1, u * 0.14), 0, TAU); g.fill();
      }
      g.globalAlpha = 1;
    },
    /** A globe of points with two orbits: everything connected, one thing active. */
    dot_sphere(g, W, H, t, P, u) {
      const cx = W / 2, cy = H / 2, r = Math.min(W, H) * 0.4, tilt = 0.42, spin = t * 0.16;
      const project = (lat, lon) => {
        const x = Math.cos(lat) * Math.sin(lon), y = Math.sin(lat), z = Math.cos(lat) * Math.cos(lon);
        return [cx + x * r, cy - (y * Math.cos(tilt) - z * Math.sin(tilt)) * r, y * Math.sin(tilt) + z * Math.cos(tilt)];
      };
      for (let band = -8; band <= 8; band++) {
        const lat = (band / 9) * (Math.PI / 2), count = Math.max(6, Math.round(64 * Math.cos(lat)));
        for (let step = 0; step < count; step++) {
          const [x, y, depth] = project(lat, (step / count) * TAU + spin + band * 0.08);
          const front = (depth + 1) / 2;
          g.globalAlpha = 0.14 + front * 0.86; g.fillStyle = depth > 0 ? P.ink : P.line;
          g.beginPath(); g.arc(x, y, Math.max(0.9, u * (0.08 + front * 0.2)), 0, TAU); g.fill();
        }
      }
      g.globalAlpha = 1; g.lineWidth = Math.max(1, u * 0.085);
      [[1.32, 0.34, -0.5, 0.21, 0], [1.18, 0.52, 0.42, -0.15, 2.1]].forEach(([size, squash, turn, speed, phase], index) => {
        g.save(); g.translate(cx, cy); g.rotate(turn);
        g.setLineDash([u * 0.3, u * 0.5]); g.strokeStyle = P.line; g.beginPath(); g.ellipse(0, 0, r * size, r * size * squash, 0, 0, TAU); g.stroke(); g.setLineDash([]);
        for (let body = 0; body < 3; body++) {
          const angle = t * speed + phase + body * 2.2, x = Math.cos(angle) * r * size, y = Math.sin(angle) * r * size * squash;
          const active = index === 0 && body === 0, side = u * (active ? 0.95 : 0.6);
          g.fillStyle = active ? P.accent : P.ground; g.strokeStyle = active ? P.accent : P.ink;
          g.fillRect(x - side / 2, y - side / 2, side, side); g.strokeRect(x - side / 2, y - side / 2, side, side);
        }
        g.restore();
      });
      const [px, py] = project(Math.PI / 2, 0);
      g.strokeStyle = P.line; for (let ring = 1; ring <= 3; ring++) { g.beginPath(); g.ellipse(px, py, u * 1.6 * ring, u * 0.62 * ring, 0, 0, TAU); g.stroke(); }
    },
    /** The mark read out of a field of characters, with a slow scan passing over it. */
    ascii_mark(g, W, H, t, P, u) {
      const ramp = ' .·:-=+*#%@', cw = Math.max(6, u * 0.92), ch = cw * 1.55, cols = Math.ceil(W / cw), rows = Math.ceil(H / ch);
      const scale = (Math.min(W, H) * 0.74) / MARK.height, ox = (W - MARK.width * scale) / 2, oy = (H - MARK.height * scale) / 2;
      const shape = DRAWINGS.ascii_mark.shape ??= new Path2D(MARK.path);
      const probe = DRAWINGS.ascii_mark.probe ??= document.createElement('canvas').getContext('2d');
      g.font = `500 ${Math.round(cw * 1.5)}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
      const scan = ((t * 0.12) % 1.4) - 0.2;
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        const x = (col + 0.5) * cw, y = (row + 0.5) * ch;
        let cover = 0;
        for (const [dx, dy] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) if (probe.isPointInPath(shape, (x + dx * cw - ox) / scale, (y + dy * ch - oy) / scale)) cover += 0.25;
        const drift = noise(col * 0.18 + t * 0.25, row * 0.3 - t * 0.12), glint = Math.exp(-(((x / W + y / H * 0.35) - scan) ** 2) / 0.004);
        const level = cover > 0 ? clamp(cover * (0.62 + drift * 0.38) + glint * 0.25) : clamp(drift * 0.2 + glint * 0.1 - 0.06);
        const index = Math.round(level * (ramp.length - 1));
        if (index === 0) continue;
        g.globalAlpha = cover > 0 ? 0.5 + level * 0.5 : 0.28 + level * 1.4; g.fillStyle = cover > 0 ? P.ink : P.line;
        g.fillText(ramp[index], x, y);
      }
      g.globalAlpha = 1;
    },
    /** A spiral read in square pixels: a small team with a wide orbit. */
    pixel_galaxy(g, W, H, t, P, u) {
      const cell = Math.max(4, u * 0.72), cols = Math.ceil(W / cell), rows = Math.ceil(H / cell), cx = W * 0.5, cy = H * 0.5, size = Math.min(W, H) * 0.46;
      g.fillStyle = P.ink;
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        const x = ((col + 0.5) * cell - cx) / size, y = (((row + 0.5) * cell - cy) / size) * 1.55, r = Math.hypot(x, y), angle = Math.atan2(y, x);
        const arms = (Math.cos(2 * (angle + Math.log(r + 0.08) * 2.4) - t * 0.25) + 1) / 2;
        let level = Math.exp(-r * r * 9) * 1.1 + arms ** 2.4 * Math.exp(-r * 1.9) * 0.95 * clamp(r * 5);
        level *= 0.72 + 0.28 * noise(col * 0.35 + t * 0.1, row * 0.35);
        const star = hash(col * 3.1, row * 1.7);
        if (star > 0.9945) level = Math.max(level, 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.6 + star * 900)));
        if (level < 0.06) continue;
        const side = cell * clamp(0.18 + level * 0.82, 0, 0.94);
        g.globalAlpha = clamp(0.22 + level * 0.85);
        g.fillRect(col * cell + (cell - side) / 2, row * cell + (cell - side) / 2, side, side);
      }
      g.globalAlpha = 1;
    },
    /** Smoke read in square pixels: order coming out of noise. */
    flow_field(g, W, H, t, P, u) {
      const cell = Math.max(4, u * 0.72), cols = Math.ceil(W / cell), rows = Math.ceil(H / cell), s = 2.6 / Math.max(cols, rows);
      g.fillStyle = P.ink;
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        const x = col * s, y = row * s;
        const wx = fbm(x * 1.4 + t * 0.05, y * 1.4 - t * 0.03), wy = fbm(x * 1.4 - t * 0.04 + 7.3, y * 1.4 + 3.1);
        const field = fbm(x * 2.2 + wx * 2.6 + t * 0.06, y * 2.2 + wy * 2.6);
        const ridge = 1 - Math.abs(field * 2 - 1);
        const level = clamp((ridge - 0.56) * 3.1) * (0.75 + 0.25 * hash(col, row));
        if (level < 0.07) { if (hash(col * 1.3, row * 2.9) > 0.997) { g.globalAlpha = 0.5; g.fillRect(col * cell + cell * 0.35, row * cell + cell * 0.35, cell * 0.3, cell * 0.3); } continue; }
        const side = cell * clamp(0.16 + level * 0.84, 0, 0.94);
        g.globalAlpha = clamp(0.2 + level * 0.8);
        g.fillRect(col * cell + (cell - side) / 2, row * cell + (cell - side) / 2, side, side);
      }
      g.globalAlpha = 1;
    },
    /** A lit sphere with a ring, in square pixels: everywhere at once. */
    ringed_planet(g, W, H, t, P, u) {
      const cell = Math.max(4, u * 0.72), cols = Math.ceil(W / cell), rows = Math.ceil(H / cell), cx = W * 0.52, cy = H * 0.5, r = Math.min(W, H) * 0.27;
      const light = [Math.cos(t * 0.18 + 2.4) * 0.75, -0.5, 0.6], norm = Math.hypot(...light);
      g.fillStyle = P.ink;
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        const px = (col + 0.5) * cell - cx, py = (row + 0.5) * cell - cy, x = px / r, y = py / r, d2 = x * x + y * y;
        const rx = x * Math.cos(0.36) + y * Math.sin(0.36), ry = (-x * Math.sin(0.36) + y * Math.cos(0.36)) / 0.26, ring = Math.hypot(rx, ry);
        let level = 0;
        const banded = ring > 1.42 && ring < 2.2 ? (0.42 + 0.3 * Math.sin(ring * 34)) * (0.75 + 0.25 * noise(Math.atan2(ry, rx) * 6 + t * 0.5, ring * 9)) : 0;
        if (d2 < 1) {
          const z = Math.sqrt(1 - d2), lambert = clamp((x * light[0] + y * light[1] + z * light[2]) / norm);
          level = 0.1 + lambert * 0.9 * (0.86 + 0.14 * Math.sin(y * 22 + noise(x * 3, y * 3) * 4));
          if (banded && ry > 0) level = Math.max(level * 0.35, banded);
        } else level = banded;
        const star = hash(col * 2.3, row * 4.1);
        if (level < 0.05 && star > 0.9955) level = 0.3 + 0.3 * Math.sin(t * 1.4 + star * 700);
        if (level < 0.06) continue;
        const side = cell * clamp(0.16 + level * 0.84, 0, 0.94);
        g.globalAlpha = clamp(0.2 + level * 0.85);
        g.fillRect(col * cell + (cell - side) / 2, row * cell + (cell - side) / 2, side, side);
      }
      g.globalAlpha = 1;
    },
  };

  // ---------------------------------------------------------------- canvas

  /** Draws one frame. The canvas takes its pixel size from its layout box unless width and height are given. */
  function draw(canvas, name, t = 0, { theme = 'dark', transparent = false, width, height, ratio = 1 } = {}) {
    const drawing = DRAWINGS[name];
    if (!drawing) throw new Error(`No Deer art called ${name}.`);
    const W = Math.round((width ?? canvas.clientWidth) * ratio) || canvas.width, H = Math.round((height ?? canvas.clientHeight) * ratio) || canvas.height;
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    const g = canvas.getContext('2d'), P = PALETTES[theme] ?? PALETTES.dark;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
    if (!transparent) { g.fillStyle = P.ground; g.fillRect(0, 0, W, H); }
    drawing(g, W, H, t, P, Math.sqrt(W * H) / 100);
  }

  /** Keeps a canvas moving while it is on screen. Returns { stop }. */
  function mount(canvas, name = canvas.dataset.deerArt, options = {}) {
    const settings = { theme: canvas.dataset.theme ?? 'dark', transparent: canvas.hasAttribute('data-transparent'), ratio: Math.min(2, globalThis.devicePixelRatio || 1), ...options };
    const still = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, visible = true;
    const start = performance.now() - (Number(canvas.dataset.start) || 0) * 1000;
    const tick = (now) => { if (visible) draw(canvas, name, (now - start) / 1000, settings); frame = still ? 0 : requestAnimationFrame(tick); };
    const watcher = 'IntersectionObserver' in globalThis ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }) : null;
    watcher?.observe(canvas);
    const resize = () => draw(canvas, name, (performance.now() - start) / 1000, settings);
    addEventListener('resize', resize);
    tick(performance.now());
    return { stop() { cancelAnimationFrame(frame); watcher?.disconnect(); removeEventListener('resize', resize); } };
  }

  globalThis.DEER_ART = { names: Object.keys(DRAWINGS), palettes: PALETTES, draw, mount };
  const auto = () => document.querySelectorAll('canvas[data-deer-art]:not([data-manual])').forEach((canvas) => mount(canvas));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();
