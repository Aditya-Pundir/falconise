# falconise.com

Static site built with Astro. No client-side JavaScript except the analytics tag. All motion is CSS.

```
npm install
npm run dev            # local preview
npm run build          # writes dist/
npm run check          # titles, canonicals, sitemap, links, banned claims
npm run check:launch   # same, and fails while any TODO is left
```

## Where things are

- `src/data/site.ts`: booking link, analytics token, legal details, socials. A `null` value shows a TODO on the site.
- `src/data/faqs.ts`: FAQ answers, shared by the homepage and the FAQ page.
- `src/pages/`: one file per page.
- `src/pages/guides/`: sourced guides. Reread every source before changing a `checked` date in `site.ts`. Prices go out of date fast.
- `src/components/SampleLead.astro`: the sample lead. It is made up, so keep the label and never add results.

## Deploying

Netlify runs `check:launch` for production, so the live site can't be replaced while a TODO remains. Previews only run `check`.
