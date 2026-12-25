import { terms } from './offer.ts';
import { founder } from './site.ts';

export interface Faq {
  q: string;
  a: string;
  link?: { label: string; href: string };
  home?: boolean;
}

export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: 'The service',
    items: [
      {
        q: 'What is a managed AI SDR?',
        a: 'It is a sales development service that a provider runs for you. AI does much of the work of finding leads, checking them and drafting emails. The provider runs the software and the process.',
      },
      {
        q: 'Who is Falconise for?',
        a: 'Software development agencies in the US that want another source of projects besides referrals. You should already know which clients you want and have someone to take sales calls.',
      },
      {
        q: 'How is this different from AI SDR software?',
        a: 'With software, your team sets it up, checks its work and keeps it running. With Falconise, we do that for you.',
        link: { label: 'Compare your options', href: '/compare/' },
        home: true,
      },
    ],
  },
  {
    title: 'Outreach',
    items: [
      {
        q: 'Which channels do you use?',
        a: 'Email only.',
      },
      {
        q: 'Do you contact companies outside the US?',
        a: 'No. We only contact leads in the US.',
      },
      {
        q: 'Who writes the emails?',
        a: 'AI drafts them. A person approves every email before it is sent.',
      },
      {
        q: 'What happens when someone replies?',
        a: 'If they are interested, we pass the reply to you and you take it from there. If they ask us to stop, we stop emailing them.',
        home: true,
      },
      {
        q: 'How many leads will you contact each month?',
        a: `The pilot covers ${terms.limits}. Each lead can get ${terms.sequence}. These are limits, not promised results.`,
      },
    ],
  },
  {
    title: 'Price and terms',
    items: [
      {
        q: 'How much does it cost?',
        a: `The pilot price is ${terms.priceMonthly}, with ${terms.commitment}. If you need more volume, we’ll quote it on the call.`,
        link: { label: 'See what is included', href: '/pricing/' },
      },
      {
        q: 'When does billing start?',
        a: `Setup and inbox warm-up usually take ${terms.setup}. ${terms.billing}`,
        home: true,
      },
      {
        q: 'Who pays for the sending domains and inboxes?',
        a: terms.sending,
      },
      {
        q: 'Who owns the sending domains?',
        a: terms.ownership,
      },
      {
        q: 'Do you guarantee a number of meetings?',
        a: 'No. Replies depend on your offer, your market and timing, and we can’t control those.',
      },
    ],
  },
  {
    title: 'The free audit',
    items: [
      {
        q: 'What is the free outbound email audit?',
        a: 'You send us the outbound emails you use now. We review them before the first call and tell you what we would change.',
        link: { label: 'See what we check', href: '/free-audit/' },
      },
      {
        q: 'Do I have to become a client to get it?',
        a: 'No. The notes are yours either way.',
      },
      {
        q: 'What if I don’t send outbound email yet?',
        a: 'Then there is nothing to audit. Book a call and we’ll start from who you want as a client.',
      },
    ],
  },
  {
    title: 'The company',
    items: [
      {
        q: 'Who runs Falconise?',
        a: `Falconise is led by ${founder.name}, ${founder.background}.`,
        link: { label: 'About Falconise', href: '/about/' },
      },
      {
        q: 'Where is Falconise based?',
        a: 'India. The service is built for agencies in the US.',
      },
      {
        q: 'How do I start?',
        a: 'Book a 20-minute call. Tell us what you sell and who buys it, and we’ll tell you whether we think outbound email is worth trying.',
      },
    ],
  },
];

export const homeFaqs = faqGroups.flatMap((g) => g.items).filter((f) => f.home);
