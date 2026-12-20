# Twin Bridge Technologies — Website

Marketing website for **Twin Bridge Technologies** — *Connecting Businesses. Delivering Results.*
Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

Live domain (intended): `https://www.twinbridgetechnologies.com`

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript check
```

## Before launch — checklist

These items come from the content brief's *Legal & Publishing Notes* and must be
confirmed by the company before the site goes public:

1. **Official email address.** The only public contact detail on the site is
   `info@twinbridgetechnologies.com`, set in [`src/data/company.ts`](src/data/company.ts)
   and marked `PLACEHOLDER`. Replace it with the verified inbox (it also feeds the
   footer, contact page, mailto fallbacks, JSON-LD and the privacy/terms pages).
2. **Contact form delivery.** Configure one of the options in `.env.example`
   (Resend or a webhook). Until then the form never pretends to send — it tells the
   visitor online submission is unavailable and opens a pre-filled email draft.
3. **Legal pages.** [`/privacy-policy`](src/app/privacy-policy/page.tsx) and
   [`/terms-and-conditions`](src/app/terms-and-conditions/page.tsx) were written to
   match the website's actual data flows (contact form, hosting logs, email
   delivery) and deliberately avoid invented facts. **Have them reviewed for your
   registered jurisdiction and final service arrangements**, and update the
   "Last updated" date if you change them.
4. **Insurance / Medicare copy.** The compliance note on the Services page and in
   [`src/data/services.ts`](src/data/services.ts) must be reviewed against current
   federal, state, carrier and industry requirements before launch.
5. **Domain & DNS.** Point `www.twinbridgetechnologies.com` at the host and make
   sure HTTPS is on. Canonical URLs, Open Graph URLs, the sitemap and robots.txt
   all use this domain (via `company.url` / `src/lib/seo.ts`).
6. **Google Search Console / Bing Webmaster Tools.** Verify the domain and submit
   `https://www.twinbridgetechnologies.com/sitemap.xml`.

### Honesty rules followed in this build

- No unverified claims about team size, years in business, certifications, client
  numbers, conversion rates, or guaranteed results appear anywhere on the site.
- No fake statistics, testimonials, or client logos.
- Unbuilt contact details (phone, WhatsApp, office address, social profiles) are
  intentionally omitted rather than invented. Add them to `company.ts` and the
  header/footer when verified.
- The contact form reports success only when an email/webhook was actually
  accepted by the provider.

---

## Project structure

```
src/
  app/
    layout.tsx                 Fonts, global metadata, header/footer, Organization + WebSite JSON-LD
    page.tsx                   Home (glass hero, marquee, welcome, services, why us, process, industries, FAQ, CTA)
    about/page.tsx             Who we are, mission & vision, values, why choose us, detailed process
    services/page.tsx          7 services with artwork, scope chips, compliance callout, Service JSON-LD
    industries/page.tsx        6 industry cards
    why-us/page.tsx            7 differentiators, process, honest-commitment band
    contact/page.tsx           Contact details + form
    privacy-policy/page.tsx    Privacy Policy
    terms-and-conditions/page.tsx  Terms & Conditions
    not-found.tsx              404 page
    api/contact/route.ts       Contact form handler (Resend → webhook → honest mailto fallback)
    sitemap.ts, robots.ts, manifest.ts
    icon.svg, apple-icon.png
  components/                  Header, Footer, Logo, HeroVisual (hero illustration + glass chips), ContactForm,
                               CtaBand, Marquee, PageHero, Reveal, SectionHeading, ServiceCard, Stamp
  data/                        company.ts, services.ts, content.ts  ← all copy lives here
  lib/seo.ts                   Metadata builder, JSON-LD helpers, OG image map
public/
  images/services/*.svg        7 hand-coded "print plate" illustrations (800×600)
  images/industries/*.svg      6 hand-coded industry plates (800×600)
  images/hero-pipeline.webp    Hero glass "pipeline" illustration (1120×1040, transparent)
  images/og/*.png              7 social share cards (1200×630)
  icons/                       PWA icons
art-src/                       Source that generates the artwork (see below)
```

## Editing content

Almost everything is data-driven:

| What | Where |
| --- | --- |
| Email, market, quick facts, navigation, legal links | `src/data/company.ts` |
| Services (title, description, scope chips, compliance note) | `src/data/services.ts` |
| Industries, values, differentiators, process steps, FAQs | `src/data/content.ts` |
| Page titles, descriptions, keywords, canonical paths | top of each `page.tsx` via `pageMetadata()` |
| Colors, type scale, animations | `src/app/globals.css` (`:root` variables + `@theme inline`) |

## Artwork

All illustrations and share images are original to this project.

- **Service / industry plates** are generated by Python from
  `art-src/artkit.py`, `art-src/services.py`, `art-src/industries.py`:

  ```bash
  python3 art-src/build.py
  ```

- **Hero illustration, OG cards and app icons** are rendered from HTML/vector
  sources with Playwright + sharp (dev-only; not needed to run the site):

  ```bash
  node art-src/hero.mjs   # public/images/hero-pipeline.webp
  node art-src/og.mjs     # public/images/og/*.png + app icons
  # set PLAYWRIGHT_PATH / SHARP_PATH / CHROMIUM_PATH if the tools live elsewhere
  ```

## Design system

- **Palette (“Cobalt”):** ice white `#F2F6FF` · deep navy `#07173F` / `#0C2880` · royal blue `#2563FF` / `#3B82FF` · sky `#9AD8FF`
- **Type:** Plus Jakarta Sans 800 (display), Manrope (body), JetBrains Mono (labels) — self-hosted via `@fontsource`
- All visual styling lives in `src/app/globals.css`; the `COBALT OVERRIDES` block at the end re-skins every component on top of the tokens at the top of the file.
- **Motion:** CSS keyframes (aurora drift, floating hero chips, orbit ring, button sheen, marquee, rotating seal) plus a small
  `IntersectionObserver` reveal. Everything respects `prefers-reduced-motion`, and content stays visible
  without JavaScript (the hidden reveal state only applies once `html.js` is set).

## Contact form

`POST /api/contact` validates the payload on the server, has a honeypot field and a
per-IP rate limit (6 requests / 10 minutes), then:

1. sends an email via **Resend** when `RESEND_API_KEY` + `CONTACT_TO_EMAIL` are set,
2. otherwise forwards JSON to **`CONTACT_WEBHOOK_URL`**,
3. otherwise returns a `mailto` fallback so the visitor can send the same inquiry from their own email app.

Fields: Full Name, Company Name, Business Email, Phone Number, Country, Service of Interest,
Estimated Project or Campaign Requirements (optional), Message. Arriving from a service card
(`/contact?service=<slug>`) preselects that service.

## SEO included

- Per-page titles/descriptions/canonicals, Open Graph + Twitter cards with 1200×630 images
- JSON-LD: Organization, WebSite, Service catalogue (Services page), FAQPage (home), ContactPage, BreadcrumbList
- `sitemap.xml` (pages, service anchors, industry anchors) and `robots.txt`
- Web app manifest, favicon, Apple touch icon, theme color
- Semantic landmarks, skip link, labelled form fields with inline errors, visible focus states

## Deploying

The site is a standard Next.js app with one dynamic route handler (`/api/contact`), so it
runs on any Node host or on Cloudflare Workers via the OpenNext adapter. Set the environment
variables from `.env.example` in the host's dashboard and point the domain at the deployment.
