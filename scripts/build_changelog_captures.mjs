// Use the App's exported, text-free screenshots for the releases it chose to feature.
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { captureFilename } from '../public/assets/release_capture.js';

const [repository = '../Moeen', sourceRef = 'origin/main'] = process.argv.slice(2);
const output = fileURLToPath(new URL('../public/assets/changelog_captures/', import.meta.url));
const readApp = file => execFileSync('git', ['show', `${sourceRef}:${file}`], { cwd: repository, maxBuffer: 10 * 1024 * 1024 });
const { releases } = JSON.parse(readApp('content/changelog/releases.json'));
const work = await mkdtemp(path.join(tmpdir(), 'deer_changelog_'));
try {
  const input = path.join(work, 'source.png');
  const exported = new Set();
  for (const release of releases) {
    if (!release.artwork?.scene || !release.changes.some(change => change.kind === 'feature' && change.id === release.artwork.featureId)) continue;
    for (const locale of ['ar', 'en']) for (const theme of ['light', 'dark']) {
      const file = captureFilename(release.version, locale, theme);
      const png = readApp(`apps/web/public/changelog/artwork/${file.replace(/\.webp$/, '.png')}`);
      await writeFile(input, png);
      execFileSync('cwebp', ['-quiet', '-lossless', input, '-o', path.join(work, file)]);
      exported.add(file);
    }
  }
  if (!exported.size) throw new Error(`No featured release screenshots in ${sourceRef}.`);
  await mkdir(output, { recursive: true });
  for (const file of exported) await copyFile(path.join(work, file), path.join(output, file));
  for (const file of await readdir(output)) {
    if (/^[0-9][0-9A-Za-z_]*\.webp$/.test(file) && !exported.has(file)) await rm(path.join(output, file));
  }
  console.log(`Exported ${exported.size} screenshots for featured releases.`);
} finally {
  await rm(work, { recursive: true, force: true });
}
