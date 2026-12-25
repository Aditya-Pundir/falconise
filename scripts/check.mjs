// Checks the built site in dist/. Runs after every build.
// --launch also fails on any TODO left in the pages (production builds use it).
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { offer, terms } from '../src/data/offer.ts';
import { site } from '../src/data/site.ts';

const root = 'dist';
const launch = process.argv.includes('--launch');
const errors = [];
const todos = new Map();
const files = readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const pages = new Map(files.map((f) => [f.replaceAll('\\', '/'), readFileSync(join(root, f), 'utf8')]));
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const seen = { title: new Map(), description: new Map() };
const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const visible = (html) => decode(html.replace(/<head[\s\S]*?<\/head>/, '').replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<br ?\/?>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const longDate = (iso) => new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const bannedHtml = [/555-555/, /geo\.region/i, /name="keywords"/i, /SearchAction/, /aggregateRating/, /aditya@/i, /www\.falconise/i];
const bannedText = [/#1\b/, /\bbest\b/i, /trusted by/i, /testimonial/i, /★/, /whatsapp/i, /linkedin/i, /\bour clients\b/i, /\bsolo\b/i, /freelanc/i, /\bhimself\b/i, /\bworks? with (US |software |agencies|clients)/i, /—/];

for (const [file, html] of pages) {
  const err = (m) => errors.push(`${file}: ${m}`);
  const text = visible(html);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="(.*?)"/)?.[1];
  for (const [k, v] of Object.entries({ title, description })) {
    if (!v) err(`no ${k}`);
    else if (seen[k].has(v)) err(`same ${k} as ${seen[k].get(v)}`);
    else seen[k].set(v, file);
  }
  if (decode(description ?? '').length > 165) err(`description is ${decode(description).length} characters`);
  if ((html.match(/<h1/g) ?? []).length !== 1) err('needs exactly one h1');
  for (const b of bannedHtml) if (b.test(html)) err(`contains ${b}`);
  for (const b of bannedText) if (b.test(`${text} ${title} ${description}`)) err(`says ${b}`);
  const beacons = (html.match(/static\.cloudflareinsights\.com/g) ?? []).length;
  if (beacons !== (launch ? 1 : 0)) err(`${beacons} analytics tags, expected ${launch ? 1 : 0}`);
  if (launch && !html.includes(site.analyticsToken)) err('analytics token missing');
  const buttons = html.match(/<[a-z]+[^>]*class="btn[^>]*>\s*Book a call/g) ?? [];
  if (!buttons.length || buttons.some((b) => !b.includes(`href="${site.bookingUrl}"`))) err('a booking button does not go to the booking link');

  const path = '/' + file.replace(/index\.html$/, '');
  if (file !== '404.html') {
    if (!html.includes(`<link rel="canonical" href="https://falconise.com${path}"`)) err('wrong canonical');
    if (!new RegExp(`<loc>https://falconise.com${path}</loc><lastmod>\\d{4}-\\d\\d-\\d\\d</lastmod>`).test(sitemap)) err('not in sitemap with a lastmod');
    if (text.split(' ').length < 150) err('very little text in the HTML');
  }

  // Schema: right types on each page, and nothing the visitor can't see
  let graph = [];
  try { graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph']; } catch { err('schema does not parse'); }
  const node = (t) => graph.find((n) => n['@type'] === t);
  const shown = (what, value) => { if (!text.toLowerCase().includes(String(value).toLowerCase())) err(`schema ${what} "${value}" is not on the page`); };
  if (JSON.stringify(graph).includes('TODO')) err('TODO inside schema');
  if (!node('Organization')) err('no Organization schema');
  if (node('Organization')?.founder) shown('founder', node('Organization').founder.name);
  if (file !== '404.html' && path !== '/') {
    const crumbs = node('BreadcrumbList')?.itemListElement ?? [];
    if (!crumbs.length) err('no BreadcrumbList');
    const nav = visible(html.match(/<nav class="wrap crumbs"[\s\S]*?<\/nav>/)?.[0] ?? '').trim().replace(/\s+/g, ' ');
    if (crumbs.map((c) => c.name).join(' ') !== nav) err(`breadcrumb schema does not match "${nav}"`);
    if (crumbs.at(-1)?.item !== `https://falconise.com${path}`) err('breadcrumb ends on the wrong page');
  }
  if (path === '/pricing/') {
    const s = node('Service'), o = s?.offers;
    if (o?.['@type'] !== 'Offer') err('no Service and Offer schema');
    else {
      if (o.price !== offer.monthlyPrice || o.priceCurrency !== offer.currency) err('Offer does not match offer.ts');
      for (const [k, v] of [['name', s.name], ['description', s.description], ['offer name', o.name], ['offer description', o.description], ['price', terms.price]]) shown(k, v);
    }
  }
  if (/^\/guides\/.+/.test(path)) {
    const a = node('Article');
    if (!a) err('no Article schema');
    else for (const [k, v] of [['headline', a.headline], ['author', `By ${a.author.name}`], ['datePublished', `Published ${longDate(a.datePublished)}`], ['dateModified', `Updated ${longDate(a.dateModified)}`]]) shown(k, v);
  }

  for (const [, url] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (/^(mailto:|https:\/\/(?!falconise\.com))/.test(url)) continue;
    const [p, hash] = url.replace('https://falconise.com', '').split('#');
    const target = p === '' ? file : p.slice(1) + (p.endsWith('/') ? 'index.html' : '');
    if (!existsSync(join(root, target))) err(`broken link ${url}`);
    else if (hash && !pages.get(target)?.includes(`id="${hash}"`)) err(`missing anchor ${url}`);
  }
  for (const [, t] of html.matchAll(/TODO: ([^<]*?)\s*(?:<|-->)/g)) todos.set(decode(t), [...(todos.get(decode(t)) ?? []), path]);
}
if (!existsSync(join(root, 'og.png'))) errors.push('og.png is missing');

console.log(`Checked ${pages.size} pages.`);
if (todos.size) {
  console.log('\nTODO before launch:');
  for (const [t, where] of todos) console.log(`  - ${t} (${new Set(where).size > 3 ? 'every page' : [...new Set(where)].join(', ')})`);
}
if (errors.length) console.error(`\nProblems:\n${errors.map((e) => `  - ${e}`).join('\n')}`);
if (launch && todos.size) console.error(`\nProduction build stopped: ${todos.size} TODOs left.`);
if (errors.length || (launch && todos.size)) process.exit(1);
