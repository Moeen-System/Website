// Rendered offline in Chrome. The only raster artwork is a localized Deer capture.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const inter = new URL('preview_art/inter-latin-wght-normal.woff2', import.meta.url).href;
const asset = file => pathToFileURL(resolve(import.meta.dirname, '..', file)).href;
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function card({ design, key, title, label, locale, lockup, visual }) {
  const ar = locale === 'ar';
  const team = key.startsWith('use_cases_');
  const lines = title.split('|').map(line => `<span>${escape(line)}</span>`).join('');
  return `<!doctype html>
<html lang="${locale}" dir="${ar ? 'rtl' : 'ltr'}">
<meta charset="utf-8">
<style>
  @font-face { font-family: Inter; src: url("${inter}"); font-weight: 100 900; }
  @font-face { font-family: Thmanyah; src: local("thmanyah sans Medium"), local("thmanyahsans-Medium"); font-weight: 500; }
  @font-face { font-family: Thmanyah; src: local("thmanyah sans Bold"), local("thmanyahsans-Bold"); font-weight: 700; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #030303; color: white; font: 500 40px Inter, Thmanyah, sans-serif; }
  main { position: relative; width: 1200px; height: 630px; overflow: hidden; isolation: isolate; }
  header { position: absolute; top: 72px; inset-inline-start: 80px; display: flex; align-items: center; gap: 26px; }
  header img { height: 63px; }
  header span { color: #aeaeae; padding-inline-start: 26px; border-inline-start: 2px solid #505050; line-height: 1.05; letter-spacing: -.04em; }
  header span:lang(ar) { letter-spacing: normal; line-height: 1.15; }
  h1 { position: absolute; bottom: 78px; inset-inline-start: 74px; margin: 0; width: 730px; font-weight: 545; font-size: 112px; letter-spacing: -.066em; line-height: 1.025; text-wrap: balance; }
  h1 span { display: block; }
  h1:lang(ar) { bottom: 71px; inset-inline-start: 80px; letter-spacing: normal; font-weight: 700; font-size: 108px; line-height: 1.19; }
  .product h1 { width: 530px; font-size: 101px; }
  .team h1 { font-size: 86px; }
  .compare h1 span:first-child { color: #a4a4a4; font-size: .68em; letter-spacing: -.045em; margin-bottom: 12px; }
  .compare h1 span:lang(ar) { letter-spacing: normal; }
  .compare h1 span:last-child { white-space: nowrap; }
  .home { display: grid; place-items: center; }
  .home header { position: static; }
  .home header img { height: 155px; }
  canvas { width: 100%; height: 100%; position: absolute; inset: 0; z-index: -2; }
  canvas:lang(ar) { transform: scaleX(-1); }
  .capture { position: absolute; inset-block: 0; inset-inline-end: 0; width: 735px; z-index: -1; overflow: hidden;
    mask-image: linear-gradient(to right, transparent, black 26%); }
  .capture:lang(ar) { mask-image: linear-gradient(to left, transparent, black 26%); }
  .capture img { position: absolute; width: 925px; top: 50%; left: 54%; transform: translate(-50%,-50%);
    filter: brightness(1.32); mask-image: linear-gradient(transparent, black 12% 88%, transparent); }
  .capture img:lang(ar) { left: 46%; }
  .product_mobile .capture img { width: 655px; top: 56%; mask-image: none; filter: none; }
  .product_mail .capture img, .use_cases_customer_support .capture img { width: 1080px; mask-image: none; filter: none; }
  .ai_mac .capture img, .product_chat .capture img { width: 755px; }
  .product_docs .capture img, .product_files .capture img { width: 700px; }
  .product_files .capture img { filter: brightness(1.65); }
  .ai_knowledge_base .capture img, .product_people .capture img, .company_join_us .capture img,
  .use_cases_engineering .capture img, .use_cases_finance .capture img { width: 810px; }
  .use_cases_operations .capture img, .use_cases_procurement .capture img { width: 760px; }
  .use_cases_product .capture img, .product_projects .capture img { width: 845px; }
  .use_cases_legal .capture img { width: 645px; }
  .ai_knowledge_base h1 { font-size: 91px; }
  .product_engineering h1 { font-size: 88px; }
  .compare h1 { width: 675px; }
  .docs h1, .editorial h1 { width: 685px; }
  .use_cases_marketing .capture img, .use_cases_human_resources .capture img { width: 785px; }
  .product_tasks .capture img, .ai_skills .capture img { width: 840px; }
  .product_meetings .capture img { width: 795px; }
</style>
<main class="${design} ${key} ${team ? 'team' : ''}">
  ${visual ? `<div class="capture"><img src="${asset(visual.src)}" alt=""></div>` : '<canvas width="2400" height="1260"></canvas>'}
  <header><img src="${asset(lockup)}" alt="">${label ? `<span>${escape(label)}</span>` : ''}</header>
  ${design === 'home' ? '' : `<h1>${lines}</h1>`}
</main></html>`;
}

// Runs in the card document. Draw fine lines at double resolution for thumbnail edges.
export async function compose({ design, key, locale }) {
  await Promise.all([...document.images].map(image => image.decode()));
  await document.fonts.ready;
  for (const font of document.fonts) {
    if (font.status === 'error') throw Error('Missing local font ' + font.family);
  }
  const heading = document.querySelector('h1');
  if (heading) {
    let size = parseFloat(getComputedStyle(heading).fontSize);
    while (heading.scrollWidth > heading.clientWidth + 1 || heading.offsetHeight > 290) {
      if (--size < 49) throw Error('Oversized title: ' + key + ' ' + locale);
      heading.style.fontSize = size + 'px';
    }
  }
  const canvas = document.querySelector('canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // Each sheet occludes the one behind it. A moving highlight follows the fold.
  function fold(count, curve, light) {
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const [x, y, ...points] = curve(t);
      const [cx, cy, radius, strength] = light(t);
      const shine = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      shine.addColorStop(0, 'rgba(255,255,255,' + strength + ')');
      shine.addColorStop(.34, 'rgba(210,210,210,' + strength * .68 + ')');
      shine.addColorStop(1, 'rgba(160,160,160,0)');
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(...points);
      ctx.lineTo(1600, 1000);
      if (y > 0) ctx.lineTo(-500, 1000);
      else ctx.lineTo(1600, -200);
      ctx.fillStyle = '#030303';
      ctx.fill();
      ctx.lineWidth = 1.45;
      ctx.strokeStyle = shine;
      ctx.stroke();
    }
  }

  if (design === 'home') {
    function wave() {
      fold(72, t => [-100, 223 + 440*t, 360, 582 - 190*t, 505, 340 + 495*t, 1320, 685 - 58*t],
        t => [130 + t*470, 350 + t*240, 610, .95 - .8*t]);
    }
    wave();
    ctx.translate(1200, 630);
    ctx.rotate(Math.PI);
    wave();
    return;
  }

  if (design === 'docs') {
    const section = key.split('_')[1];
    const chapter = ['get', 'workspace', 'ai', 'connect', 'admin', 'developers', 'resources'].indexOf(section);
    const tilt = 52 * chapter;
    fold(76, t => [600 + t*670, 760, 1050 - tilt + t*240, 435, 435 + tilt + t*510, 85 + t*550, 1430, -120 + t*320],
      t => [870 + t*255, 185 + t*340, 380, .98 - .63*t]);
    return;
  }

  if (design === 'compare') {
    fold(80, t => [520 + t*820, 760, 1150 - 445*t, 430, 580 + 430*t, 130, 1380, -180 + t*410],
      t => [950 + t*140, 310, 480, .98 - .53*t]);
    return;
  }

  if (['product_architecture', 'ai_mcp', 'status', 'roadmap', 'company_about'].includes(key)) {
    // A continuous ribbon for system, company and architecture pages.
    const bend = { product_architecture: 300, ai_mcp: 105, status: 175, roadmap: 235, company_about: 380 }[key];
    fold(90, t => [245 + t*1060, -140, 1150 - bend + 420*t, 360 - 375*t,
      385 + bend + 265*t, 85 + 355*t, 1390, 650 - 140*t],
      t => [760 + 365*t, 135 + 230*t, 425, 1 - .78*t]);
    return;
  }

  const offset = key.length % 5 * 45;
  fold(68, t => [460 + t*780, 740, 1220 - offset + 110*t, 360 - 410*t, 540 + t*840, 200 + t*490, 1310, -110 + t*230],
    t => [870 + t*240, 255 + 140*t, 500, .99 - .5*t]);
}
