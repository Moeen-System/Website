import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

export async function buildWebfonts(root) {
  const filename = 'thmanyah_webfonts.json';
  let bundle;
  for (const path of [root + filename, '/etc/secrets/' + filename]) {
    try {
      bundle = JSON.parse(await readFile(path, 'utf8'));
      break;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  if (!bundle) return '';

  const weights = ['400', '500', '600 700'];
  const faces = weights.map(weight => {
    const base64 = bundle[weight];
    const bytes = typeof base64 === 'string' ? Buffer.from(base64, 'base64') : Buffer.alloc(0);
    if (bytes.subarray(0, 4).toString() !== 'wOF2' || bytes.length < 48 || bytes.readUInt32BE(8) !== bytes.length) {
      throw new Error('Invalid Thmanyah webfont for weight ' + weight);
    }
    return bytes;
  });
  // The package starts with one big-endian byte length per weight, then the WOFF2 faces.
  const lengths = Buffer.alloc(4 * faces.length);
  faces.forEach((face, index) => lengths.writeUInt32BE(face.length, 4 * index));
  const pack = Buffer.concat([lengths, ...faces]);
  // A content hash in the name lets the browser keep the package across visits and pick up a new one at once.
  const name = 'thmanyah_web.' + createHash('sha256').update(pack).digest('hex').slice(0, 12) + '.pack';
  await writeFile(root + 'dist/assets/' + name, pack);
  await writeFile(root + 'dist/assets/thmanyah_web.js', `(() => {
  const weights = ${JSON.stringify(weights)};
  const preload = document.getElementById('thmanyah-font');
  const store = 'deer-thmanyah';
  // Keep the package in the Cache Storage API as well, so a later visit reads it from disk
  // before the first paint even though the site's HTTP cache headers ask for revalidation.
  async function cached() {
    try {
      const hit = await (await caches.open(store)).match(preload.href);
      return hit ? hit.arrayBuffer() : null;
    } catch { return null; }
  }
  async function download() {
    const response = await fetch(preload.href);
    if (!response.ok) return null;
    const bytes = await response.clone().arrayBuffer();
    try {
      const cache = await caches.open(store);
      await cache.put(preload.href, response);
      for (const key of await cache.keys()) if (key.url !== preload.href) await cache.delete(key);
    } catch {}
    return bytes;
  }
  async function load(bytes) {
    if (!bytes) return;
    const lengths = new DataView(bytes);
    let offset = 4 * weights.length;
    const faces = weights.map((weight, index) => {
      const length = lengths.getUint32(4 * index);
      const data = new Uint8Array(bytes, offset, length);
      offset += length;
      return new FontFace('Deer Thmanyah Sans', data, { weight });
    });
    // Apply the font whenever it arrives. On a slow phone connection that can be after the
    // first paint, and keeping the fallback font for the whole visit was the bigger problem.
    for (const face of await Promise.all(faces.map(face => face.load()))) document.fonts.add(face);
  }
  const fromNetwork = () => download().then(load).catch(() => {});
  // A package kept from an earlier visit is applied straight away, without waiting for the network.
  cached().then(bytes => {
    if (bytes) return load(bytes).catch(() => {});
    // Safari can request the same file twice if fetch starts while the preload is still in flight.
    if (!preload.relList.supports?.('preload') || performance.getEntriesByName(preload.href, 'resource').length) fromNetwork();
    else {
      preload.addEventListener('load', fromNetwork, { once: true });
      preload.addEventListener('error', fromNetwork, { once: true });
    }
  });
})();
`);
  return '<link id="thmanyah-font" rel="preload" href="/assets/' + name + '" as="fetch" crossorigin fetchpriority="high">\n<script src="/assets/thmanyah_web.js"></script>';
}
