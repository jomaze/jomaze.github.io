# Jomaze · website

Bilingual (ES/EN) website for **Jomaze**, the philosophical counselling and media literacy practice of Josefina Mata Zetina.

- Spanish (default): `/`
- English: `/en/`

## Stack

[Astro](https://astro.build) static site, no client framework.

- **Static output** (`dist/`) runs unchanged on GitHub Pages now and on Cloudflare Pages later.
- **One layout, two languages**: header, footer and sections are shared components; every text lives in two files (`src/i18n/copy.es.ts`, `src/i18n/copy.en.ts`).
- **Fast and private**: under 1 KB of JavaScript (mobile menu only), self-hosted fonts (no Google Fonts requests, no cookies, no analytics), inline SVG illustrations.
- **SEO built in**: per-page title and description, canonical and `hreflang` links, sitemap, Open Graph image, JSON-LD (ProfessionalService, FAQPage).

## Editing content

| What | Where |
| --- | --- |
| All page texts (ES / EN) | `src/i18n/copy.es.ts`, `src/i18n/copy.en.ts` |
| Legal pages (terms, recordings, privacy, Impressum) | `src/content/legal/{es,en}/*.md` |
| Email, booking link, site URL, draft mode | `src/config.ts` |
| Page addresses (slugs) | `src/i18n/routes.ts` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` variables) |
| Illustrations | `src/components/art/*.astro`, logo in `src/components/Logo.astro` |

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run check    # type check
```

Node 22.23+ (see `.nvmrc`).

## Deploy

### GitHub Pages (now)

1. Repository **Settings → Pages → Source: GitHub Actions**.
2. Push to `main`. `.github/workflows/deploy.yml` builds and publishes to <https://jomaze.github.io>.

### Cloudflare Pages (later)

Connect the repository in Cloudflare (Workers & Pages → Create → Pages → Connect to Git):

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node version: from `.nvmrc`

Then change `url` in `src/config.ts` to the final domain.

### Custom domain (jomaze.de)

When the WordPress site is retired: set `url: 'https://jomaze.de'` in `src/config.ts`, add the domain in GitHub Pages (or Cloudflare Pages) settings and point DNS there. Add redirects from the most visited old WordPress URLs if any are linked from elsewhere.

## Draft mode

`draft: true` in `src/config.ts` keeps search engines out (`noindex` on every page, `robots.txt` disallows all) and shows a "pending legal review" note on the legal pages. Set it to `false` only when the open items below are done.

## Open items before going public

From the content document ("do not publish until…"):

- [ ] Legal postal address for the Impressum and privacy policy
- [ ] Legal / business status and required tax details (USt-IdNr. or § 19 UStG note)
- [ ] Phone number or second contact channel for the Impressum (recommended)
- [ ] Final hosting provider described in the privacy policy (GitHub Pages now, Cloudflare later)
- [ ] Booking system: Setmore link → `bookingUrl` in `src/config.ts`; Zoom; describe both in the privacy policy
- [ ] Payment processors (Stripe, PayPal) and how invoices are handled
- [ ] Retention schedule
- [ ] Recording consent forms (separate consent per option, outside the website)
- [ ] Legal review of terms, privacy policy and fees (fees were marked "proposed")
- [ ] Email provider named in the privacy policy (a domain address such as hola@jomaze.de is recommended)

Assets:

- [ ] Portrait of Josefina for the About page
- [ ] Original illustrations from jomaze.de, if they are to be reused (confirm licence; see below)

## Illustrations and licences

The current jomaze.de runs on the "Advice" WordPress theme; most of its imagery (line-art faces and leaves, partner logos, testimonial portraits, popup photo) appears to be the theme's demo content. This site uses its own SVG illustrations in the same hand-drawn line-and-blob style, plus a new mark (film camera + Φ) from the brief. To reuse illustrations from jomaze.de, put the files in `public/images/` and confirm the theme licence covers use outside that WordPress install.

Fonts: Fraunces (headings) and Open Sans (text), both SIL Open Font License, served from this site.
