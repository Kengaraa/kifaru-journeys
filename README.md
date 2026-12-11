# Kifaru Journeys: East Africa safari website

A premium, multi-page safari travel website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Lucide React** and **Framer Motion**.

"Kifaru Journeys" is a placeholder brand. Change the name, tagline and contact details in `src/config/site.ts`.

## Build status

This is **Stage 3**: everything from Stages 1 and 2, plus galleries, lightbox, destination map, advanced safari filters, developer attribution and polish.

| Area | Status |
| --- | --- |
| Design system, typography, tokens | Complete |
| Navbar (desktop mega menus, accessible mobile menu), footer | Complete |
| Homepage (all sections) | Complete |
| Newsletter form and API route | Complete |
| `/destinations`, `/destinations/[slug]` (8 destinations) | Working, first version |
| `/safaris` (query filters), `/safaris/[slug]` (6 safaris) | Working, first version |
| `/guides` (topic filter), `/guides/[slug]` (6 guides) | Working, first version |
| `/accommodation`, `/accommodation/[slug]` (6 sample listings) | Working, first version |
| SEO: metadata, Open Graph, JSON-LD, sitemap, robots, 404 | Complete |
| `/plan-your-safari` multi-step enquiry form | Complete (Stage 2) |
| `/contact` with working form, email, WhatsApp, optional map | Complete (Stage 2) |
| `/faqs` categorized accordions with search | Complete (Stage 2) |
| `/about` editorial page | Complete (Stage 2) |
| Global footer developer credit with email, WhatsApp and GitHub icons | Complete (Stage 3) |
| Destination pages: photo gallery with lightbox, highlights, best season, wildlife, map, related destinations | Complete (Stage 3) |
| `/destinations` interactive schematic map | Complete (Stage 3) |
| `/safaris` search plus destination, length, style and accommodation filters with removable chips | Complete (Stage 3) |
| Safari pages: gallery, timeline itinerary, related safaris and destinations, mobile enquiry bar | Complete (Stage 3) |
| Page fade transition, scroll reveals, loading and error states | Complete (Stage 3) |

## Stage 3 notes

- **Developer credit and contact details** live in `src/config/site.ts` (`siteConfig.developer` and `siteConfig.contact`). The footer, contact page and every WhatsApp or email link read from there. Email, WhatsApp (`https://wa.me/254743986398`) and GitHub (`https://github.com/Kengaraa`) are set.
- **Filters** are plain query parameters (`/safaris?q=mara&destination=amboseli&duration=4-6&type=family&accommodation=Luxury%20lodge`), so they work without JavaScript and old links such as `?type=family` still work.
- **Enquiry prefill** is unchanged: `/plan-your-safari?safari=<slug>` and `?destination=<slug>` still prefill the five-step form.
- **Gallery and lightbox** (`src/components/shared/Gallery.tsx`) use the native `<dialog>` element: arrow keys, Escape, swipe and a close button all work.
- **Map pins** are approximate and kept in `src/data/destination-coordinates.ts`. The map is schematic, not for navigation.
- Animations respect the reduced-motion setting.

## Requirements

- **Node.js 20.9 or newer** (Node 22 LTS recommended). Download from https://nodejs.org
- **VS Code** (optional but recommended)

Check your version in PowerShell: `node -v`

## Install and run (Windows)

1. Extract the ZIP to a folder, for example `C:\Projects\kifaru-journeys`.
2. Open the folder in VS Code: **File, Open Folder**.
3. Open a terminal in VS Code: **Terminal, New Terminal** (PowerShell is fine).
4. Install dependencies:

   ```powershell
   npm install
   ```

5. Start the development server:

   ```powershell
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

### Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build (run `build` first) |
| `npm run typecheck` | TypeScript check |
| `npm run check:images` | Confirms every photo in the registry loads |

If PowerShell blocks `npm` with a script execution error, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or use **Command Prompt** instead.

## First thing to do: check the photography

Photos are Unsplash images referenced by id in `src/data/images.json`. They could not be loaded or visually verified while this project was built, so please run:

```powershell
npm run check:images
```

It lists any image that fails to load. For each failure, open the photo you want on unsplash.com, copy the id from the image URL (the `photo-...` part), and paste it into that entry in `images.json`. Also glance over each page: if a photo's subject does not match its description, change the `id` and the `alt` text together.

If an image fails at runtime, the site shows a neutral green panel instead of a broken icon, so layouts never break.

To use your own photography, put files in `public/images/` and change `imageUrl()` in `src/data/images.ts` to return local paths.

## Configuration

Copy `.env.example` to `.env.local` and edit it:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for canonical links, sitemap, Open Graph |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_LOCATION` | Contact details and WhatsApp links |
| `NEWSLETTER_WEBHOOK_URL` | Where newsletter signups are sent |

The default email, phone and WhatsApp number are **placeholders**. Replace them before launch.

### How the newsletter form delivers signups

The form validates on the page and again on the server (`src/app/api/newsletter/route.ts`).

1. If `NEWSLETTER_WEBHOOK_URL` is set, each signup is POSTed to it as JSON (works with Zapier, Make, n8n, Google Apps Script, or your own endpoint).
2. Without a webhook, signups are saved to `.data/newsletter.jsonl` when running locally.
3. On Vercel without a webhook, the form shows an error instead of pretending the signup worked, because serverless hosting cannot keep local files.

## Project structure

```
src/
  app/                     Routes (App Router)
    page.tsx               Homepage
    destinations/          List + [slug] detail
    safaris/               List (filters) + [slug] detail
    guides/                List (topic filter) + [slug] article
    accommodation/         List + [slug] detail
    about, faqs, contact, plan-your-safari/
    api/newsletter/        Newsletter endpoint
    api/enquiry/           Plan Your Safari endpoint
    api/contact/           Contact form endpoint
    layout.tsx, globals.css, not-found.tsx, sitemap.ts, robots.ts
  components/
    ui/                    Button, TextLink, SectionHeading, SafariImage
    layout/                Navbar, MegaMenu, MobileMenu, Footer, Logo
    cards/                 DestinationCard, SafariCard, ArticleCard, AccommodationCard
    home/                  Homepage sections
    forms/                 NewsletterForm, PlanYourSafariForm, ContactForm, fields
    shared/                PageHero, FaqExplorer, FilterPills, JsonLd, Providers
  config/                  site.ts (brand, contact), navigation.ts
  data/                    destinations, safaris, guides, accommodation, testimonials, images
  lib/                     content.ts, metadata.ts, validation.ts, delivery.ts, form-handler.ts, rate-limit.ts, api-client.ts, cn.ts
  types/                   Shared TypeScript types
scripts/check-images.mjs   Image checker
```

## Forms: how submissions are delivered

The Plan Your Safari form (`/api/enquiry`) and the Contact form (`/api/contact`) validate on the page and again on the server with the same Zod schemas (`src/lib/validation.ts`), include a hidden honeypot field, and are rate limited per connection. Each successful submission gets a reference such as `KJ-7M4QXD`.

Delivery is configured in `.env.local` (see `.env.example`):

1. **Email:** set `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` (and `ENQUIRY_FROM_EMAIL` on a domain verified in Resend). Messages are sent as plain text with the visitor's address as reply-to.
2. **Webhook:** set `FORM_WEBHOOK_URL` to receive each submission as JSON.
3. **Neither set, local development:** submissions are saved to `.data/enquiry.jsonl` and `.data/contact.jsonl`, so you can test the whole flow without any account.
4. **Neither set, deployed on Vercel:** the form shows an error with a WhatsApp fallback instead of claiming the message was sent.

To test the real path locally, set `FORM_WEBHOOK_URL` to a free test URL from a service such as webhook.site and submit the form.

Plan Your Safari can be prefilled with links such as `/plan-your-safari?safari=3-day-masai-mara` or `/plan-your-safari?destination=amboseli` (the safari and destination pages already link this way).

The rate limiter is in memory, which is fine for one server. On serverless hosting add a shared store (Upstash Redis or Vercel KV) or a bot-protection service for stronger protection.

## Editing content

- **FAQs:** edit `src/data/faqs.ts`. Add your real deposit, payment and cancellation terms to the Bookings and payments answers.
- **About page:** edit `src/data/about.ts`. The copy describes approach only, with no company history, awards or certifications; add verified facts there. The note about the name "Kifaru" (Swahili for rhinoceros) should be removed if you rename the brand. Set `teamIsPlaceholder` to false once you replace the role cards with real names and photographs.
- **Contact map:** set `NEXT_PUBLIC_MAP_QUERY` (for example "Westlands, Nairobi, Kenya") to show a Google map. It stays hidden until set.


All content is data, not hard-coded in pages.

- **Destinations, safaris, guides, accommodation:** edit the files in `src/data/`. New entries get their own page, sitemap entry and menu link automatically.
- **Prices:** `priceFrom` on a safari is intentionally unset, so the site shows "Price on request". Add a verified number (USD) to show "From $X".
- **Sample content:** accommodation listings and testimonials carry `isSample: true`, which shows a visible note on the site. Replace them with real properties and permissioned reviews, then set `isSample: false`.
- **Moving to a CMS:** pages read content only through `src/lib/content.ts`. Reimplement those functions to fetch from Sanity, Contentful, Strapi or a database and nothing else changes.

## Design system

Tokens live in the `@theme` block of `src/app/globals.css`.

- **Colours:** forest greens, ivory, sand, earth browns, and gold used sparingly for action.
- **Type:** Fraunces (display serif) and Instrument Sans (body), self-hosted through Fontsource, so no external font requests.
- **Radii by role:** images, cards and form fields each have their own token.
- **Motion:** one hero entrance sequence, plus responses to user actions (menus, tabs, carousel). Reduced-motion preferences are respected.

## Accessibility notes

Skip link, visible focus rings, forms with labelled fields, inline errors tied to inputs and focus moved to the first invalid field, FAQ accordions that expose expanded state and hide collapsed answers from assistive technology, keyboard-operable mega menus (Escape closes and restores focus), a mobile menu with focus trapping and scroll lock, and roving-tabindex arrow-key navigation in the parks tabs.

## Known limits of this stage

- Typecheck and production build passed, and every route returned the expected status with the right links and filter counts when requested over HTTP. Nothing was tested in a real browser or on real devices, so the gallery, lightbox, map, mobile menu, keyboard use and horizontal overflow still need a manual pass.

### Manual test checklist

1. Widths 360, 390, 768, 1024, 1440 and 1920 px: scroll every page and check there is no sideways scrolling.
2. Footer: the email icon opens your mail app, WhatsApp opens a chat with +254 743 986 398, GitHub opens github.com/Kengaraa.
3. Destination page: gallery arrows, thumbnails, swipe on a phone, open the lightbox, use Left/Right/Escape, confirm focus returns to the gallery.
4. Map: hover and Tab through the pins, and check the chips below the map on a phone.
5. Safaris: try search, each filter, combinations, removable chips, and the empty state.
6. Safari page: Enquire button leads to the prefilled form; the mobile bar does not cover the footer.
7. Tab through the whole site with the keyboard, and test with reduced motion enabled in your OS.
8. Chrome, Edge, Firefox and Safari (iPhone) at least once.
- The footer, contact page and WhatsApp links use the supplied contact details. The brand name, accommodation listings and testimonials are placeholders.
- Icons are Lucide only. Social links in the footer stay hidden until you add URLs in `siteConfig.social`.
