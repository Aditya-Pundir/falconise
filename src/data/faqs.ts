import { site } from './site';

export interface Faq {
  q: string;
  a: string;
  todo?: string; // shown after the answer while a fact is missing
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
        a: 'Software development agencies in the US that want another source of projects besides referrals. It works best when you already know which clients you want and have someone to take sales calls.',
      },
      {
        q: 'How is this different from AI SDR software?',
        a: 'With software, your team sets it up, checks its work and keeps it running. With Falconise, we do that for you.',
        link: { label: 'Compare your options', href: '/compare/' },
      },
      {
        q: 'Do I have to run any software?',
        a: 'No. We run it.',
      },
    ],
  },
  {
    title: 'Outreach',
    items: [
      {
        q: 'Which channels do you use?',
        a: 'Email only.',
        home: true,
      },
      {
        q: 'Do you contact companies outside the US?',
        a: 'No. We only contact leads in the US.',
      },
      {
        q: 'Who writes the messages?',
        a: 'AI drafts them. A person approves every message before it is sent.',
        home: true,
      },
      {
        q: 'What happens when someone replies?',
        a: 'If they are interested, we pass the reply to you and you take it from there. If they ask us to stop, we stop emailing them.',
        home: true,
      },
      {
        q: 'How many leads will you contact each month?',
        a: site.volumeLimits ?? '',
        todo: site.volumeLimits ? undefined : 'pilot volume limits',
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
        home: true,
      },
      {
        q: 'Do I have to become a client to get the audit?',
        a: 'No. You can use our notes whether or not you hire us.',
      },
      {
        q: 'What if I don’t send outbound email yet?',
        a: 'Then there is nothing to audit. Book a call and we will start from who you want as a client.',
      },
    ],
  },
  {
    title: 'Price and terms',
    items: [
      {
        q: 'How much does it cost?',
        a: 'The pilot is $1,500 a month, billed monthly in advance.',
        link: { label: 'See what is included', href: '/pricing/' },
        home: true,
      },
      {
        q: 'Is there a long contract?',
        a: 'No. The pilot is billed one month at a time.',
      },
      {
        q: 'Do you guarantee a number of meetings?',
        a: 'No. Replies depend on your offer, your market and timing, and we cannot control those. We would rather say so now.',
      },
    ],
  },
  {
    title: 'The company',
    items: [
      {
        q: 'Who runs Falconise?',
        a: 'Aditya founded Falconise and runs it.',
        link: { label: 'About Falconise', href: '/about/' },
      },
      {
        q: 'Where is Falconise based?',
        a: 'India. We work with agencies in the US and only contact leads in the US.',
      },
      {
        q: 'How do I start?',
        a: 'Book a 20-minute call. If you already send outbound email, we will audit it before we talk. Tell us what you sell and who buys it, and we will tell you whether we think outbound email is worth trying.',
      },
    ],
  },
];

export const homeFaqs = faqGroups.flatMap((g) => g.items).filter((f) => f.home);
