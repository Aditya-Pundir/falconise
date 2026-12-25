// Competitor and market prices. Every entry needs the page it came from.
// Change `checked` only after rereading every page below. Ignore seasonal discounts.

export const checked = '2026-12-26';

export const aiSdrs = {
  aisdr: {
    name: 'AiSDR, pay as you go',
    url: 'https://aisdr.com/pricing/',
    perPerson: 1.5,
    covers: 'Charged daily',
    runBy: 'Your team',
  },
  reply: {
    name: 'Reply.io, Jason AI SDR',
    url: 'https://reply.io/pricing/',
    monthly: 500,
    activeContacts: 1000,
    runBy: 'Your team',
  },
  elevenx: {
    name: '11x, Outbound Growth plan',
    url: 'https://www.11x.ai/products/alice/pricing',
    yearly: 36000,
    newProspectsPerMonth: 2000,
    runBy: 'Your team, with onboarding and support',
  },
  artisan: {
    name: 'Artisan',
    url: 'https://www.artisan.co/pricing',
    covers: 'You talk to sales',
    runBy: 'Ask them',
  },
  aisdrManaged: {
    name: 'AiSDR, fully managed',
    url: 'https://aisdr.com/pricing/',
    monthly: 2500,
    covers: 'Listed as an extra on top of a plan',
    runBy: 'AiSDR',
  },
};

export const outsourced = {
  cience: {
    name: 'CIENCE',
    url: 'https://www.cience.com/pricing/',
    offshoreSdr: 1750,
    usOrEuropeSdr: 3500,
    campaignTeam: 2000,
    platform: 499,
  },
  ebq: {
    name: 'EBQ',
    url: 'https://ebq.com/ebq-pricing/',
    monthly: 5000,
    covers: 'One half-time employee, with a yearly commitment',
  },
  salesroads: {
    name: 'SalesRoads',
    url: 'https://salesroads.com/pricing/',
    perFourWeeks: 11950,
    covers: 'One dedicated SDR with a support team',
  },
};

export const hiring = {
  url: 'https://www.bls.gov/news.release/ecec.nr0.htm',
  period: 'September 2026',
  benefitsShare: 0.3, // benefits as a share of private employers' total cost
  exampleSalary: 60000, // our example, not a market figure
};
