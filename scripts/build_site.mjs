import { buildFooter } from './build_footer.mjs';
import { buildNavigation } from './build_navigation.mjs';
import { buildProductPages } from './build_product_pages.mjs';
import { buildDocs } from './build_docs.mjs';
import { buildWebfonts } from './build_webfonts.mjs';
import { swashHeaders } from '../public/assets/swash.js';
import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
try{process.loadEnvFile(root+'.env');}catch(error){if(error.code!=='ENOENT')throw error;}
// WAITLIST_API_URL keeps its Render name; the site now uses only its origin, the App, for public feeds.
const endpoint=new URL(process.env.WAITLIST_API_URL??'');
if(endpoint.pathname!=='/api/public/actions'||endpoint.username||endpoint.password||endpoint.search||endpoint.hash)throw Error('Invalid App public actions URL.');
if(endpoint.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(endpoint.hostname))throw Error('HTTPS is required.');
const contactEmail = process.env.TEAM_EMAIL?.trim() || undefined;
if (contactEmail && (contactEmail.length > 254 || !/^[a-z0-9][a-z0-9._+-]*@[a-z0-9.-]+\.[a-z]{2,}$/i.test(contactEmail))) throw Error('Invalid team email address.');
// Keep fictional customer proof in the local preview only.
const production=Boolean(process.env.RENDER);
const landing=await readFile(root+'public/index.html','utf8');
const publishable=production
  ? landing.replace(/^[ \t]*<(section|a)\b[^>]* data-placeholder="proof"[^>]*>[\s\S]*?<\/\1>\n?/gm,'')
  : landing;
if(!landing.includes('<!-- SITE_NAVIGATION -->'))throw Error('Missing site navigation marker.');
if(production && /data-placeholder="proof"/.test(publishable))throw Error('Placeholder proof remains in the production landing page.');
await rm(root+'dist',{recursive:true,force:true});
await mkdir(root+'dist');
await cp(root+'public',root+'dist',{
  recursive:true,
  filter:source=>!production || !source.startsWith(root+'public/assets/fonts/thmanyah'),
});
const fontScript = production ? await buildWebfonts(root) : '';
const homepage = publishable
  .replace(/<main\b[\s\S]*?<\/main>/, swashHeaders)
  .replace('<!-- SITE_NAVIGATION -->', buildNavigation())
  .replace('<!-- SITE_FOOTER -->', buildFooter())
  .replace('<!-- THMANYAH_WEBFONT -->', fontScript);
await writeFile(root + 'dist/index.html', homepage);
if(production){
  const styles=await readFile(root+'dist/assets/arabic_font.css','utf8');
  const previewFontFiles=/,\n    url\(\/assets\/fonts\/thmanyahsans-[A-Za-z]+\.woff2\) format\("woff2"\)/g;
  await writeFile(root+'dist/assets/arabic_font.css',styles.replace(previewFontFiles,''));
}
// The waitlist has closed. Shared /waitlist/ links open the App's sign-up instead.
const signup='https://app.deerapp.co/signup';
await mkdir(root+'dist/waitlist',{recursive:true});
await writeFile(root+'dist/waitlist/index.html',`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>دير · Deer</title><meta name="robots" content="noindex"><link rel="canonical" href="${signup}"><meta http-equiv="refresh" content="0; url=${signup}"></head><body><a href="${signup}">جرّب دير · Try Deer</a></body></html>`);
console.log('Built the Deer landing page.');
await buildProductPages(root, endpoint.origin, landing, fontScript, contactEmail);
await buildDocs(root, fontScript);
