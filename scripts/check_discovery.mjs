// Verify the static response that a crawler gets without running any site scripts.
import { readFile, access, readdir } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { ORIGIN, DOCS_ORIGIN, LOCALES, localePath } from '../public/assets/locale_paths.js';

// Check that structured answers also appear in the static body. Ignore typographic
// elongation marks in Arabic and whitespace added by the template.
const compact = text => text.replace(/[\sـ]/gu, '');
function checkAnswers(html, graph, url) {
  const faq = graph.find(item => item['@type'] === 'FAQPage');
  if (!faq) return;
  const entities = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
  const body = compact(html.slice(html.indexOf('<body'))
    .replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, key => entities[key]));
  for (const question of faq.mainEntity) {
    for (const value of [question.name, question.acceptedAnswer.text]) {
      assert(value && body.includes(compact(value)), 'FAQ markup differs from the page on ' + url);
    }
  }
}

export async function checkDiscovery(root, version) {
  const folders = { [ORIGIN]: root + 'dist', [DOCS_ORIGIN]: root + 'dist_docs' };
  const anchors = new Map();
  const links = [];
  for (const [origin, folder] of Object.entries(folders)) {
    const sitemap = await readFile(folder + '/sitemap.xml', 'utf8');
    const entries = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(.*?)<\/url>/gs)];
    const urls = entries.map(match => match[1]);
    const robots = await readFile(folder + '/robots.txt', 'utf8');
    assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'), origin);
    const blocked = [...robots.matchAll(/^Disallow:\s*(\/\S*)/gm)].map(match => match[1]);
    const index = await readFile(folder + '/llms.txt', 'utf8');
    const references = new Set([...index.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => match[1]));
    const sources = { ar: new Set(), en: new Set() };
    for (const file of ['/llms-full.txt', '/llms-full.ar.txt']) {
      const text = await readFile(folder + file, 'utf8');
      const language = file.endsWith('.ar.txt') ? 'ar' : 'en';
      for (const [, url] of text.matchAll(/^(?:Source|المصدر): (\S+)$/gm)) sources[language].add(url);
    }
    const pages = new Set(urls);
    assert(urls.length && pages.size === urls.length, 'Empty or duplicate sitemap entries on ' + origin);
    const titles = new Set();
    const descriptions = new Set();
    // Catch forgotten pages as well as redirects accidentally included in a sitemap.
    for (const file of await readdir(folder, { recursive: true })) {
      if (!file.endsWith('.html')) continue;
      const url = origin + '/' + file.replace(/(^|\/)index\.html$/, '$1');
      if (!pages.has(url)) {
        const html = await readFile(folder + '/' + file, 'utf8');
        assert(html.includes('name="robots" content="noindex'), 'Missing from sitemap: ' + url);
      }
    }
    for (const [, url, entry] of entries) {
      const route = new URL(url);
      assert.equal(route.origin, origin);
      assert(!blocked.some(prefix => route.pathname.startsWith(prefix)), 'Blocked by robots.txt: ' + url);
      const date = entry.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1];
      if (date !== undefined) assert.equal(new Date(date).toISOString().slice(0, 10), date, url);
      const locale = route.pathname.startsWith('/en/') ? 'en' : 'ar';
      assert(sources[locale].has(url), 'Missing source in llms-full: ' + url);
      const html = await readFile(folder + route.pathname + 'index.html', 'utf8');
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
      anchors.set(url, new Set(ids));
      assert.equal(anchors.get(url).size, ids.length, 'Duplicate id on ' + url);
      for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
        const target = new URL(href, url);
        if (folders[target.origin] && target.pathname.endsWith('/')) links.push([url, target]);
      }
      const markdown = html.match(/type="text\/markdown" href="([^"]+)"/)?.[1];
      assert(references.has(markdown || url), 'Missing link in llms.txt: ' + url);
      if (markdown) {
        assert.equal(markdown, url.slice(0, -1) + '.md');
        const body = await readFile(folder + new URL(markdown).pathname, 'utf8');
        assert(body.includes(': ' + url + '\n'), 'Incorrect Markdown source: ' + markdown);
      }
      assert.equal(html.match(/<link rel="canonical"/g)?.length, 1, url);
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
        assert(entry.includes(`hreflang="${lang}" href="${target}"`), 'Wrong sitemap alternate: ' + url);
        assert(pages.has(target) && html.includes(`hreflang="${lang}" href="${target}"`), 'Invalid alternate on ' + url);
      }
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1])['@graph'];
      checkAnswers(html, graph, url);
      const page = graph.find(item => item['@id'] === url + '#webpage');
      assert.equal(page?.isPartOf?.['@id'], origin + '/#website', url);
      assert(graph.some(item => item['@id'] === page.isPartOf['@id']), url);
      if (page.mainEntity) assert(graph.some(item => item['@id'] === page.mainEntity['@id']), url);
      assert(html.includes(`property="og:url" content="${url}"`), url);
      const app = graph.find(item => item['@type'] === 'SoftwareApplication');
      if (app) assert.equal(app.softwareVersion, version, url);
      const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
      assert(image && html.includes(`name="twitter:image" content="${image}"`), url);
      for (const asset of [image, ...(app ? [app.screenshot] : [])]) {
        const { origin: host, pathname } = new URL(asset);
        await access(folders[host] + pathname);
      }
    }
    console.log(`Verified ${urls.length} indexable pages on ${origin}.`);
  }
  const outgoing = new Map([...anchors.keys()].map(url => [url, new Set()]));
  for (const [source, target] of links) {
    const url = target.origin + target.pathname;
    assert(anchors.has(url), `Link to noncanonical page on ${source}: ${target}`);
    outgoing.get(source).add(url);
    if (target.hash && !target.hash.startsWith('#:~:')) {
      assert(anchors.get(url).has(decodeURIComponent(target.hash.slice(1))), `Broken anchor on ${source}: ${target}`);
    }
  }
  // Pages that link only to each other are also unreachable from the homepage.
  const reachable = new Set([ORIGIN + '/', ORIGIN + '/en/']);
  for (const url of reachable) {
    for (const target of outgoing.get(url)) reachable.add(target);
  }
  for (const url of anchors.keys()) assert(reachable.has(url), 'Unreachable from home: ' + url);
  console.log(`Checked ${links.length} page links and their anchors across both hosts.`);
}
