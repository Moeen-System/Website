// Bengo close-ups for the homepage module cards. Run capture.mjs first, then:
// node scripts/home_visuals/modules/render.mjs /absolute/screens/folder [name,name]
// Needs macOS with the Xcode command line tools and cwebp.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const screens = path.resolve(process.argv[2]);
const only = process.argv[3]?.split(',');
const output = path.join(here, '../../../public/assets/app_shots/modules');
// Four bengo styles: a screen edge, a phone, a screen that fills the frame, and one card on its own.
// Where the shown part of the window starts, the optical center (both in window pixels), the width in view
// (fraction of the window), roll and lens. Values are for English. Engineering has two centers because its titles are in English on both pages. Arabic mirrors the camera, never the pixels.
const shots = {
  chat: { kind: 'phone', at: [0, 185, 128, 1.10, -15, 0] },
  calls: { dark: true, at: [108, 205, 205, .50, 9, 4] },
  meetings: { kind: 'surface', at: [160, 262, 238, .38, -11, 0] },
  mail: { at: [34, 210, 108, .56, -23, 0] },
  tasks: { kind: 'card', at: [0, 142, 46, 1.22, -12, 1] },
  projects: { at: [34, 215, 125, .52, -7, 6] },
  docs: { dark: true, kind: 'surface', at: [176, 215, 268, .42, 12, 0] },
  files: { height: 900, at: [306, 590, 408, .58, -20, 0] },
  crm: { dark: true, at: [170, 235, 262, .50, 16, 0] },
  people: { kind: 'phone', at: [0, 200, 146, 1.12, 13, 5] },
  engineering: { kind: 'surface', height: 900, at: [336, { en: 205, ar: 500 }, 424, .44, -16, 1] },
  ai: { dark: true, kind: 'phone', at: [0, 205, 132, 1.10, -18, 0] },
};
const sizes = { phone: [390, 844], card: [284, 96] };
// Neighbors differ in every column count, so no two cards beside each other share an angle.
// Foreshortening, perspective and aperture, from Studio 08.
const lens = [[1.079, 1.02, .144, .07, .96], [1.032, 1.16, -.063, .189, 1.02], [1.299, 1.05, -.19, .049, .84], [1.028, 1.685, .052, .326, 1.33],
  // Low over the desk, then turned to either side.
  [1.02, 1.75, .02, .50, .85], [1.22, 1.02, .40, .08, .62], [1.22, 1.02, -.40, .08, .62]];
const work = mkdtempSync(path.join(tmpdir(), 'closeups-'));
try {
  execFileSync('clang++', ['-O3', '-std=c++17', '-fobjc-arc', path.join(here, 'bengo.mm'), '-framework', 'Foundation', '-framework', 'CoreGraphics', '-framework', 'ImageIO', '-o', path.join(work, 'bengo')]);
  copyFileSync(path.join(here, 'room.png'), path.join(work, 'room.png'));
  const jobs = [];
  for (const [name, { kind = 'screen', dark = false, height = 560, at: [top, x, y, width, roll, k] }] of Object.entries(shots)) for (const locale of ['ar', 'en']) {
    if (only && !only.includes(name)) continue;
    const [windowWidth, windowHeight] = sizes[kind] ?? [760, height];
    const rtl = locale === 'ar', center = (x[locale] ?? x) / windowWidth, [X, Y, u, v, aperture] = lens[k];
    jobs.push({
      src: path.join(screens, `${name}_${locale}.png`), path: `${name}_${locale}_light.png`, light: !dark, kind, w: 1080,
      top: top / windowHeight,
      at: [rtl ? 1 - center : center, (y - top) / (windowHeight - top), width, rtl ? -roll : roll, X, Y, rtl ? -u : u, v, aperture * (kind === 'surface' ? 1.9 : 1.5)],
    });
  }
  writeFileSync(path.join(work, 'bengo.json'), JSON.stringify(jobs));
  execFileSync(path.join(work, 'bengo'), { cwd: work });
  mkdirSync(output, { recursive: true });
  for (const { path: file } of jobs) execFileSync('cwebp', ['-quiet', '-q', '84', '-m', '6', path.join(work, file), '-o', path.join(output, file.replace('.png', '.webp'))]);
} finally { rmSync(work, { recursive: true }); }
