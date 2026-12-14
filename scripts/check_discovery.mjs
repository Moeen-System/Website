// Verify the static response that a crawler gets without running any site scripts.
import { readFile, access } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { ORIGIN, DOCS_ORIGIN, LOCALES, localePath } from '../public/assets/locale_paths.js';

export async function checkDiscovery(root, version) {
  const folders = { [ORIGIN]: root + 'dist', [DOCS_ORIGIN]: root + 'dist_docs' };
  for (const [origin, folder] of Object.entries(folders)) {
    const sitemap = await readFile(folder + '/sitemap.xml', 'utf8');
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
    const pages = new Set(urls);
    assert(urls.length && pages.size === urls.length, 'Empty or duplicate sitemap entries on ' + origin);
    const titles = new Set();
    const descriptions = new Set();
    for (const url of urls) {
      const route = new URL(url);
      assert.equal(route.origin, origin);
      const locale = route.pathname.startsWith('/en/') ? 'en' : 'ar';
      const html = await readFile(folder + route.pathname + 'index.html', 'utf8');
      assert(html.includes(`<html lang="${locale}"`) && html.includes(`rel="canonical" href="${url}"`), url);
      assert(html.includes('name="robots" content="index, follow'), url);
      assert.equal(html.match(/<h1[ >]/g)?.length, 1, url);
      for (const [pattern, seen] of [[/<title>(.+?)<\/title>/, titles], [/<meta name="description" content="(.+?)">/, descriptions]]) {
        const value = html.match(pattern)?.[1]?.trim();
        assert(value && !seen.has(value), 'Missing or repeated title or description on ' + url);
        seen.add(value);
      }
      for (const lang of [...LOCALES, 'x-default']) {
        const target = origin + localePath(route.pathname, lang === 'x-default' ? 'en' : lang);
        assert(pages.has(target) && html.includes(`hreflang="${lang}" href="${target}"`), 'Invalid alternate on ' + url);
      }
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1])['@graph'];
      assert(graph.some(item => item['@id'] === url + '#webpage'), url);
      const app = graph.find(item => item['@type'] === 'SoftwareApplication');
      if (app) assert.equal(app.softwareVersion, version, url);
      const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
      for (const asset of [image, ...(app ? [app.screenshot] : [])]) {
        const { origin: host, pathname } = new URL(asset);
        await access(folders[host] + pathname);
      }
    }
    console.log(`Verified ${urls.length} indexable pages on ${origin}.`);
  }
}
