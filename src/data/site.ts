// Facts about Falconise. Leave a value as null until it is confirmed.
// Every null shows a TODO on the site and blocks the production build.
// Our price, limits and billing terms are in offer.ts.

export const site = {
  name: 'Falconise',
  url: 'https://falconise.com',
  email: 'hello@falconise.com',
  bookingUrl: 'https://cal.com/aditya-pundir-yav6tb/20-min-meeting',
  analyticsToken: '69106496baa74178a21fea269318164d', // Cloudflare Web Analytics, public by design
  legalName: 'Aditya Pundir', // the sole proprietor, shown on the privacy page
};

export const founder = {
  name: 'Aditya Pundir',
  background: 'an engineer with a background in agency software and AI automation',
};

// The founder and guide author in schema
export const founderSchema = {
  '@type': 'Person',
  '@id': `${site.url}/#founder`,
  name: founder.name,
  jobTitle: 'Founder',
  url: `${site.url}/about/`,
};

// Tools that handle personal data. Shown on the privacy page.
export const tools = [
  { use: 'Hosting', name: 'Netlify' },
  { use: 'Analytics', name: 'Cloudflare' },
  { use: 'Booking', name: 'Cal.com' },
  { use: 'Email', name: 'Hostinger' },
  { use: 'Payments', name: 'Skydo' },
];

export const nav = [
  { label: 'How it works', href: '/how-it-works/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Compare', href: '/compare/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'About', href: '/about/' },
];

export const guides = [
  {
    href: '/guides/ai-sdr-cost/',
    title: 'What an AI SDR costs',
    summary: 'Prices from the vendors’ own pages, next to the cost of outsourced and in-house SDRs.',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    href: '/guides/outbound-email-audit/',
    title: 'How to audit your outbound email',
    summary: 'Six checks you can do yourself, in the order that matters.',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    href: '/guides/us-cold-email-rules/',
    title: 'US cold email rules',
    summary: 'What the CAN-SPAM Act and Gmail ask of you, in plain words.',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
];

// Every page, for the sitemap and breadcrumbs.
// Change `modified` when the content of a page changes.
export const pages: { path: string; name: string; modified: string }[] = [
  { path: '/', name: 'Home', modified: '2026-12-26' },
  { path: '/how-it-works/', name: 'How it works', modified: '2026-12-26' },
  { path: '/pricing/', name: 'Pricing', modified: '2026-12-26' },
  { path: '/compare/', name: 'Compare', modified: '2026-12-26' },
  { path: '/guides/', name: 'Guides', modified: '2026-12-26' },
  ...guides.map((g) => ({ path: g.href, name: g.title, modified: g.modified })),
  { path: '/faq/', name: 'FAQ', modified: '2026-12-26' },
  { path: '/about/', name: 'About', modified: '2026-12-26' },
  { path: '/free-audit/', name: 'Free audit', modified: '2026-12-26' },
  { path: '/privacy/', name: 'Privacy', modified: '2026-12-26' },
];

export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
