// Tell IndexNow search engines (Bing, Yandex, Naver, Seznam and others) that the published
// pages changed, so they recrawl them within minutes. Bing's index also feeds ChatGPT
// search and Microsoft Copilot. Run after a production deploy has gone live:
//
//   node scripts/indexnow.mjs            submit every address in the live sitemaps
//   node scripts/indexnow.mjs --dry-run  list the addresses without sending them
//
// The key is public by design: search engines confirm it by fetching /<key>.txt on each host.
// deerapp.co and docs.deerapp.co are submitted separately, each with its own sitemap.
const KEY = '121c9a1c85be44e0c61570758364c789';

for (const HOST of ['deerapp.co', 'docs.deerapp.co']) {
  const ORIGIN = `https://${HOST}`;
  const response = await fetch(`${ORIGIN}/sitemap.xml`, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error(`The live ${HOST} sitemap returned HTTP ${response.status}.`);
  const urls = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replaceAll('&amp;', '&'));
  if (!urls.length) throw Error(`The live ${HOST} sitemap lists no addresses.`);

  const keyFile = await fetch(`${ORIGIN}/${KEY}.txt`, { signal: AbortSignal.timeout(15000) });
  if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) throw Error(`${ORIGIN}/${KEY}.txt is not live yet. Deploy the site first.`);

  if (process.argv.includes('--dry-run')) {
    console.log(urls.join('\n'));
    console.log(`${urls.length} ${HOST} addresses would be submitted.`);
    continue;
  }
  const submit = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(30000),
  });
  // 200 and 202 both mean the submission was received.
  if (![200, 202].includes(submit.status)) throw Error(`IndexNow returned HTTP ${submit.status}: ${await submit.text()}`);
  console.log(`Submitted ${urls.length} ${HOST} addresses to IndexNow (HTTP ${submit.status}).`);
}
