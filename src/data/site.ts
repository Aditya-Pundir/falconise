// Facts about Falconise. Leave a value as null until it is confirmed.
// Every null marked "launch" shows a TODO on the site and blocks the
// production build. See scripts/check.mjs.

export const site = {
  name: 'Falconise',
  url: 'https://falconise.com',
  email: 'hello@falconise.com',

  // launch
  bookingUrl: null as string | null, // Cal.com link, 20-minute call
  analyticsToken: null as string | null, // Cloudflare Web Analytics site token
  volumeLimits: null as string | null, // e.g. leads and emails per month in the pilot
  legalName: null as string | null,
  postalAddress: null as string | null,
  dataTools: null as string | null, // tools that handle client and prospect data
  retention: null as string | null, // how long data is kept

  // optional
  founderPhoto: null as { src: string; width: number; height: number } | null,
  socials: [] as { label: string; url: string }[], // confirmed profiles only
};

export const pilotIncludes = [
  'One target customer profile',
  'Lead research',
  'Lead qualification',
  'Email outreach',
  'Follow-ups',
  'A weekly report',
];

export const nav = [
  { label: 'How it works', href: '/how-it-works/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Compare', href: '/compare/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'About', href: '/about/' },
];

// Newest facts first. Update `checked` only after rereading every source.
export const guides = [
  {
    href: '/guides/ai-sdr-cost/',
    title: 'What an AI SDR costs',
    summary: 'Prices from the vendors’ own pages, next to the cost of outsourced and in-house SDRs.',
    checked: '2026-12-26',
  },
  {
    href: '/guides/outbound-email-audit/',
    title: 'How to audit your outbound email',
    summary: 'Six checks you can do yourself, in the order that matters.',
    checked: '2026-12-26',
  },
  {
    href: '/guides/us-cold-email-rules/',
    title: 'US cold email rules',
    summary: 'What the CAN-SPAM Act and Gmail ask of you, in plain words.',
    checked: '2026-12-26',
  },
];

export const pages: { path: string; lastmod?: string }[] = [
  { path: '/' },
  ...nav.map((n) => ({ path: n.href })),
  { path: '/free-audit/' },
  ...guides.map((g) => ({ path: g.href, lastmod: g.checked })),
  { path: '/privacy/' },
];
