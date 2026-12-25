// Runs before every build. Fails if our price, limits or billing terms, or a
// competitor's price, are typed outside their data files.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { offer, terms } from '../src/data/offer.ts';
import { aiSdrs, outsourced } from '../src/data/competitors.ts';

const allowed = ['src/data/offer.ts', 'src/data/competitors.ts'];
const number = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',?'); // 1500 or 1,500
const amount = (n) => new RegExp(`\\$\\s?${number(n).replace('.', '\\.')}(0)?(?![\\d,.]*\\d)`);
const [min, max] = offer.setupWeeks;

const rules = [
  ...[offer.monthlyPrice, offer.leadsPerMonth, offer.emailsPerMonth].map((n) => [
    'our price or limits', new RegExp(`(?<![\\d,.#])${number(n)}(?![\\d%]|,\\d|\\.\\d)`),
  ]),
  ['our cost per lead', amount(terms.costPerLead.replace(/[^\d.]/g, ''))],
  ['our follow-up limit', new RegExp(`\\b(${offer.followUpsPerLead}|two) follow-ups`, 'i')],
  ['our setup time', new RegExp(`\\b(${min}|two)\\s?(-|–|to)\\s?(${max}|three)\\s?weeks`, 'i')],
  ['our currency', new RegExp(`\\b(${offer.currency}|${offer.currencyName})\\b`, 'i')],
  ['our billing terms', new RegExp(`${offer.commitment}|first day of sending|in advance|we pay for the sending|you own the domains`, 'i')],
  ...[aiSdrs, outsourced].flatMap((group) => Object.values(group)).flatMap((c) =>
    Object.entries(c)
      .filter(([k, v]) => typeof v === 'number' && !/contacts|prospects/i.test(k))
      .map(([, v]) => [`${c.name} price`, amount(v)]),
  ),
];

const problems = [];
for (const root of ['src', 'public']) {
  for (const f of readdirSync(root, { recursive: true }).map((f) => join(root, String(f)).replaceAll('\\', '/'))) {
    if (!/\.(astro|ts|js|mjs|md|mdx|json|txt|html)$/.test(f) || allowed.includes(f)) continue;
    readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      for (const [what, re] of rules) if (re.test(line)) problems.push(`${f}:${i + 1} has ${what} typed in: ${line.trim().slice(0, 90)}`);
    });
  }
}
if (problems.length) {
  console.error(`Read these from src/data/offer.ts or competitors.ts instead:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('Prices, limits and billing terms come only from their data files.');
