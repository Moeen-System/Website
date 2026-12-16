// Chrome renders this document off-line. Arabic faces are installed on the design machine.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const sprite = readFileSync(new URL('docs_icons.svg', import.meta.url), 'utf8');
const inter = new URL('preview_art/inter-latin-wght-normal.woff2', import.meta.url).href;
const esc = text => String(text ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const asset = file => pathToFileURL(resolve(import.meta.dirname, '..', file)).href;

function illustration({ visual, locale }) {
  if (visual.type === 'shot') return `<img class="art" src="${asset(visual.src)}" alt="">`;
  if (visual.type === 'blocks') {
    const { kind, items, label } = visual;
    return `<section class="stack ${kind}">
      ${label ? `<strong>${esc(label)}</strong>` : ''}
      ${items.map(({ title, note, value }) => `<div>
        <bdi>${esc(title)}</bdi>
        ${note ? `<span>${esc(note)}</span>` : ''}
        ${value ? `<bdi>${esc(value)}</bdi>` : ''}
      </div>`).join('')}
    </section>`;
  }
  // The construction corners echo the product menu. Use the guide's own glyph.
  const glyph = visual.name;
  if (!sprite.includes(`id="d-${glyph}"`)) throw Error(`Unknown link preview icon: ${glyph} (${locale})`);
  return `<svg class="symbol" viewBox="0 0 480 360">
    <defs>${sprite}
      <pattern id="lattice" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="10" cy="10" r="1.15" fill="#aaa"/>
      </pattern>
      <radialGradient id="fade"><stop offset=".44" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
      <mask id="soft"><rect width="480" height="360" fill="url(#fade)"/></mask>
    </defs>
    <g transform="rotate(-9 240 180)">
      <g mask="url(#soft)">
        <rect width="480" height="360" fill="url(#lattice)"/>
        <path d="M0 70H480M0 290H480M130 0V360M350 0V360" stroke="#bcbcbc"/>
      </g>
      <rect x="130" y="70" width="220" height="220" rx="44" fill="white" stroke="#dedede" stroke-width="1.7"/>
      <path d="M130 95V70H155 M325 70H350V95 M350 265V290H325 M155 290H130V265" fill="none" stroke="#444" stroke-width="2"/>
      <use href="#d-${glyph}" x="182" y="122" width="116" height="116"/>
    </g>
  </svg>`;
}

export function card(spec) {
  const { design, key, title, label, locale, lockup } = spec;
  const ar = locale === 'ar';
  const classes = [design, key];
  if (spec.visual?.src?.includes('/teams/')) classes.push('team');
  if (spec.visual?.src?.includes('/blocks/')) classes.push('block');
  if (spec.visual?.src?.includes('/high_class/')) classes.push('detail');
  return `<!doctype html>
<html lang="${locale}" dir="${ar ? 'rtl' : 'ltr'}">
<meta charset="utf-8">
<style>
  @font-face { font-family: Inter; src: url("${inter}"); font-weight: 100 900; }
  @font-face { font-family: Thmanyah; src: local("thmanyah sans Medium"), local("thmanyahsans-Medium"); font-weight: 500; }
  @font-face { font-family: Thmanyah; src: local("thmanyah sans Bold"), local("thmanyahsans-Bold"); font-weight: 700; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, Thmanyah, sans-serif; font-weight: 500; color: #0c0c0c; }
  main { position: relative; width: 1200px; height: 630px; overflow: hidden; background: white; isolation: isolate; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; }
  header { position: absolute; top: 73px; inset-inline-start: 80px; display: flex; align-items: center; gap: 25px; }
  header img { height: 58px; width: auto; }
  header span { border-inline-start: 2px solid #d4d4d4; font-size: 36px; letter-spacing: -.05em; line-height: 1.15; font-weight: 490; padding-inline-start: 24px; color: #616161; white-space: nowrap; }
  h1 { position: absolute; top: 305px; transform: translateY(-50%); inset-inline-start: 74px; margin: 0; font-weight: 570; font-size: 98px; letter-spacing: -.062em; line-height: .99; }
  h1 span { display: block; white-space: nowrap; }
  :lang(ar) header span { letter-spacing: normal; font-size: 38px; line-height: 1.23; }
  :lang(ar) h1 { font-weight: 700; letter-spacing: normal; font-size: 91px; line-height: 1.2; inset-inline-start: 80px; }
  .art, .stack, .symbol { position: absolute; inset-inline-end: 68px; top: 281px; transform: translateY(-50%); width: 564px; }
  .art { height: 360px; object-fit: contain; mix-blend-mode: multiply; }
  .block .art, .detail .art, .team .art { width: 640px; height: 400px; inset-inline-end: 28px; }
  .detail .art { width: 670px; inset-inline-end: 18px; }
  .product_chat .art { top: 78px; inset-inline-end: -7px; width: 722px; height: auto; transform: none;
    mask-image: linear-gradient(to right,transparent 1%,black 10% 90%,transparent 99%), linear-gradient(to bottom,transparent,black 12% 86%,transparent 99%); mask-composite: intersect; }
  .product_mobile .art { height: 476px; width: 236px; inset-inline-end: 222px; top: 301px; mix-blend-mode: normal; transform: translateY(-50%) rotate(9deg); }
  .symbol { width: 530px; }
  .stack { display: grid; gap: 15px; width: 476px; inset-inline-end: 110px; font-size: 24px; line-height: 1.25; }
  .stack div { display: grid; align-items: center; grid-template-columns: auto 1fr auto; gap: 10px; border: 1px solid #e4e4e4; border-radius: 16px; padding: 20px 24px; background: #fff; box-shadow: 0 10px 24px #00000008; }
  .stack div:nth-child(2) { position: relative; inset-inline-start: 25px; }
  .stack span { color: #666; font-size: 17px; }
  .stack bdi:last-child { font-weight: 600; }
  .plans div { grid-template-columns: 1fr auto; gap: 3px; padding: 13px 24px; }
  .plans span { grid-column: 1; grid-row: 2; }
  .plans bdi:last-child { grid-column: 2; grid-row: 1/3; }
  .releases div { grid-template-columns: 1fr auto; font-size: 15px; color: #646464; }
  .releases bdi:last-child { justify-self: end; }
  .releases span { grid-column: 1 / -1; grid-row: 2; font-size: 21px; color: #111; }
  .upcoming strong { color: #777; font-size: 18px; font-weight: 500; }
  .upcoming div::before { content: ''; border: 2px dashed #aaa; width: 18px; height: 18px; border-radius: 50%; margin-inline-end: 5px; }
  .home { display: grid; place-items: center; }
  .home header { position: static; }
  .home header img { height: 161px; }
  .architecture { background: #090909; color: #fff; }
  .architecture h1 { top: 329px; font-size: 76px; line-height: 1.05; }
  .architecture header { top: 94px; }
</style>
<main class="${classes.join(' ')}">
  <canvas width="3600" height="1890"></canvas>
  <header><img src="${asset(lockup)}" alt="">${label ? `<span>${esc(label)}</span>` : ''}</header>
  ${design === 'home' ? '' : `<h1>${title.split('|').map(line => `<span>${esc(line)}</span>`).join('')}</h1>`}
  ${design === 'standard' ? illustration(spec) : ''}
</main></html>`;
}

// Self-contained so Playwright can run it in the temporary card document.
export async function compose({ key, locale, design }) {
  const ar = locale === 'ar';
  await Promise.all([...document.images].map(image => image.decode()));
  await document.fonts.ready;
  for (const font of document.fonts) {
    if (font.status === 'error') throw Error('Missing local font ' + font.family);
  }
  const fit = (element, maxWidth, maxHeight) => {
    if (!element) return;
    let size = parseFloat(getComputedStyle(element).fontSize);
    while (element.offsetWidth > maxWidth || element.offsetHeight > maxHeight) {
      if (--size < 31) throw Error('Oversized copy: ' + element.innerText);
      element.style.fontSize = size + 'px';
    }
  };
  fit(document.querySelector('header span'), 342, 64);
  fit(document.querySelector('h1'), design === 'architecture' ? 565 : 450, 255);
  const stack = document.querySelector('.stack');
  if (stack && stack.offsetHeight > 390) throw Error('Too many rows in ' + key);
  const ctx = document.querySelector('canvas').getContext('2d');
  ctx.scale(3, 3);
  // Only the background reflects. All text, lockups and captures are native to their locale.
  if (ar) { ctx.translate(1200, 0); ctx.scale(-1, 1); }
  const { cos, sin, exp, PI } = Math;
  const bell = x => exp(-x*x);

  if (design === 'architecture') {
    // Two intertwined paths share a single continuous surface.
    ctx.translate(888, 314);
    ctx.rotate(-.34);
    ctx.lineWidth = .8;
    for (let j=0; j<94; j++) {
      const v = j/94 * PI*2;
      ctx.strokeStyle = 'rgba(255,255,255,' + (.23 + .52*(1+cos(v))*.5) + ')';
      ctx.beginPath();
      for (let i=0; i<=780; i++) {
        const u = PI*2*i/780;
        const r = 174 + 52*cos(2*u+v);
        const x = r*cos(u);
        const y = r*sin(u)*.74 + 78*sin(2*u) + 31*sin(2*u+v);
        ctx.lineTo(x,y);
      }
      ctx.closePath();
      ctx.stroke();
    }
    return;
  }

  if (design === 'home') {
    // Two quiet banks of dots leave the wordmark in open paper.
    for (let side=0; side<2; side++) {
      ctx.save();
      if (side) { ctx.translate(1200,630); ctx.rotate(PI); }
      for (let j=0; j<92; j++) {
        const t = j/91;
        for (let i=-80; i<235; i++) {
          const x = i*6.2 + 143*t + 34*sin(6*t+i*.04);
          const u = x/1200;
          const y = 401 + 194*u + 70*sin(8*u-1.42+3*t) + 385*(t*.44 + t*t*.56);
          if (y>635 || x < -3 || x>1204) continue;
          const weight = (.08+.88*bell((t-.24)/.24))*(1-.98*u);
          ctx.beginPath();
          ctx.fillStyle = 'rgba(0,0,0,'+weight+')';
          ctx.arc(x,y,.78+1.92*weight,0,PI*2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
    return;
  }

  function ridge(y, amplitude, start, end, depth, phase, shift, ink, pitch) {
    for (let j=0; j<110; j++) {
      const t=j/109;
      for (let i=-90; i<360; i++) {
        const x = i*pitch + shift*t + 24*sin(3*t + i*.014+phase);
        const u = x/1200;
        const height = y + start*u + amplitude*sin(u*7+phase+t*2.8) + end*bell((u-1.08+t*.18)/.195) + depth*(t*.36+t*t*.64);
        if (x< -5 || x>1205 || height>635 || height< -5) continue;
        const tone = ink*(.18+.82*bell((t-.24)/.205))*(.72+.28*cos(9*u+phase-4*t));
        ctx.fillStyle='rgba(8,8,8,'+tone+')';
        ctx.beginPath();
        ctx.arc(x,height,.65+pitch*.29*(.15+tone),0,2*PI);
        ctx.fill();
      }
    }
  }
  const chat = key === 'product_chat';
  ridge(540,61,-20,chat ? -341 : -179,520,3.24,140,.33,5.7);
  ridge(577,72,-31,chat ? -300 : -215,560,.52,230,.77,6.2);
  ridge(636,74,-2,-128,540,2.6,127,.63,5.6);
  if (chat) {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.roundRect(701,325,421,127,15);
    ctx.fill();
  }
}
