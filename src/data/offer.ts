// The only place for our price, currency, limits and billing terms.
// Pages, meta descriptions, schema and calculations read from here.
// scripts/check-config.mjs fails the build if they are typed anywhere else.

export const offer = {
  currency: 'USD',
  currencyName: 'US dollars',
  monthlyPrice: 1500,
  leadsPerMonth: 300,
  followUpsPerLead: 2,
  emailsPerMonth: 900,
  setupWeeks: [2, 3],
  commitment: 'no long contract',
};

if (offer.emailsPerMonth !== offer.leadsPerMonth * (1 + offer.followUpsPerLead)) {
  throw new Error('offer.ts: emailsPerMonth should be leadsPerMonth x (first email + follow-ups)');
}

export const money = (n: number, currency = offer.currency) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
  }).format(n);

const [minWeeks, maxWeeks] = offer.setupWeeks;

export const terms = {
  price: money(offer.monthlyPrice),
  priceMonthly: `${money(offer.monthlyPrice)} a month`,
  costPerLead: money(offer.monthlyPrice / offer.leadsPerMonth),
  leads: String(offer.leadsPerMonth),
  emailsPerLead: String(1 + offer.followUpsPerLead),
  limits: `up to ${offer.leadsPerMonth} leads and ${offer.emailsPerMonth} emails a month`,
  sequence: `a first email plus up to ${offer.followUpsPerLead} follow-ups`,
  setup: `${minWeeks} to ${maxWeeks} weeks`,
  commitment: offer.commitment,
  sending: 'We pay for the sending domains and inboxes as part of the pilot price.',
  ownership: 'You own the domains and keep them if you leave.',
  billing: 'Billing starts on the first day of sending, then monthly in advance.',
};
