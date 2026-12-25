# falconise.com

Static site built with Astro. No client-side JavaScript except the analytics tag. Project rules are in `CLAUDE.md`.

```
npm install
npm run dev                # local preview
npm run build              # preview build: checks dist/, TODOs allowed, no analytics
npm run build:production   # live build: adds analytics, fails while any TODO is left
```

## Where things are

- `src/data/offer.ts`: our price, currency, limits and billing terms. The only place for them.
- `src/data/competitors.ts`: competitor prices, each with its source page and the date checked.
- `src/data/site.ts`: booking link, analytics token, founder and legal details, tools, page dates. A `null` value shows a TODO.
- `src/data/faqs.ts`: FAQ answers.
- `src/pages/`: one file per page.
- `src/components/SampleLead.astro`: the sample lead. It is made up, so keep the label and never add results.

## What the build checks

- `scripts/check-config.mjs`, before the build: prices, limits and billing terms aren't typed outside their data files.
- `scripts/check.mjs`, after the build: titles, canonicals, sitemap, links, banned claims, and schema that matches the visible text.

Netlify runs `build:production` for the live site and `build` for previews.
