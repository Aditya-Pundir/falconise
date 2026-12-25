// Checks the built site in dist/. Run after `npm run build`.
// Add --launch to also fail on any TODO left in the pages.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const launch = process.argv.includes('--launch');
const errors = [];
const todos = [];
const files = readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const seen = { title: new Map(), description: new Map() };
const pages = new Map(files.map((f) => [f.replaceAll('\\', '/'), readFileSync(join(root, f), 'utf8')]));
const banned = [
  /#1\b/, /trusted by/i, /testimonial/i, /★/, /555-555/, /geo\.region/i, /name="keywords"/i, /SearchAction/,
  /linkedin/i, /whatsapp/i, /adityapundir|aditya@/i, /www\.falconise/i,
];

for (const [file, html] of pages) {
  const err = (m) => errors.push(`${file}: ${m}`);
  const text = html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="(.*?)"/)?.[1];
  for (const [k, v] of Object.entries({ title, description })) {
    if (!v) err(`no ${k}`);
    else if (seen[k].has(v)) err(`same ${k} as ${seen[k].get(v)}`);
    else seen[k].set(v, file);
  }
  if ((html.match(/<h1/g) ?? []).length !== 1) err('needs exactly one h1');
  if (file !== '404.html') {
    const path = '/' + file.replace(/index\.html$/, '');
    if (!html.includes(`<link rel="canonical" href="https://falconise.com${path}"`)) err('wrong canonical');
    if (!readFileSync(join(root, 'sitemap.xml'), 'utf8').includes(`<loc>https://falconise.com${path}</loc>`)) err('not in sitemap');
    if (text.split(/\s+/).length < 150) err('very little text in the HTML');
  }
  for (const b of banned) if (b.test(html)) err(`contains ${b}`);
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (/^(mailto:|https:\/\/(?!falconise\.com))/.test(url)) continue;
    const [path, hash] = url.replace('https://falconise.com', '').split('#');
    const target = path === '' ? file : path.slice(1) + (path.endsWith('/') ? 'index.html' : '');
    if (!existsSync(join(root, target))) err(`broken link ${url}`);
    else if (hash && !pages.get(target)?.includes(`id="${hash}"`)) err(`missing anchor ${url}`);
  }
  for (const [, t] of html.matchAll(/TODO: ([^<]*?)\s*(?:<|-->)/g)) todos.push(t);
}
if (!existsSync(join(root, 'og.png'))) errors.push('og.png is missing');

console.log(`Checked ${pages.size} pages.`);
const open = [...new Set(todos)];
if (open.length) console.log(`\nTODO before launch:\n${open.map((t) => `  - ${t}`).join('\n')}`);
if (errors.length) console.error(`\nProblems:\n${errors.map((e) => `  - ${e}`).join('\n')}`);
if (errors.length || (launch && open.length)) process.exit(1);
