# Falconise website

## Goals, in order
1. Be recommended by AI assistants for managed AI SDR for software agencies
2. Rank higher in search

The site must look highly professional and load fast.

## Positioning
Managed AI SDR for US software development agencies. Finds leads, qualifies
them, sends outbound email and handles follow-ups. Email only, US leads only.
A person approves every email. Currently taking pilot clients.

## Truth
- Never invent clients, results, reviews, features or founder details.
- Never imply existing clients. Say "built for", not "works with".
- No guaranteed meetings. No "#1", "best" or "trusted by".
- Label samples as samples.
- Missing facts are TODOs. Production builds fail while a launch TODO remains.
- Competitor facts need a source URL and the date checked.

## Copy
Plain, short and direct. No AI-sounding language, no filler, no repetition.

## Design
Off-white, near-black, one deep green. One self-hosted sans-serif. Left-aligned,
thin rules, plenty of space. No gradients, stock photos, fade-ins or scroll
animations. WCAG AA contrast. Menu and FAQ work without JavaScript.

## Technical
- Astro, static output. All copy is in the raw HTML.
- Price, currency, limits and billing terms live in one config file. Pages,
  meta descriptions, schema and calculations read from it.
- Competitor prices live in their own data file.
- Schema must match the visible text.
- Unique title, description and canonical on every page.
- Never deploy or push without my approval.
