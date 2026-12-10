# Build Prompt: Kishore Car Travels Website

You are a senior frontend engineer and UI designer. Build a complete, production-ready, mobile-first marketing website for **Kishore Car Travels**, a car travels / taxi rental business in **Khammam, Telangana**. The site's main job is to turn visitors into **phone calls and WhatsApp enquiries**. It is not an online-payment booking engine.

The project folder already contains:
- `PROMPT.md` (this file). Follow it exactly.
- `public/brand/`: the final logos, favicons and OG image. Use these files and do not redesign the logo.

---

## 0. Research first (before writing any code)

Study these reference websites and save a short `DESIGN-NOTES.md` covering layout patterns, how they present fleet, fares and routes, trust signals, CTA placement, typography and spacing, and what they do badly (clutter, repeated blocks, weak mobile UX), which we must avoid:

1. https://www.savaari.com: trust bar (ratings + 24x7 number), simple trip-type tabs, clean service cards
2. https://www.tejastravels.com: hero booking form with trip tabs, fleet cards (seats, AC, fare, Enquire), route pages with distance, time and starting fare, FAQ, multiple contact paths
3. https://hurryupcabs.com: use-case sections (wedding, corporate, family) and vehicle presentation

Then build something **cleaner and better** than these: less cluttered than the aggregators and friendly for a local Khammam family, who should be able to call or WhatsApp in under 10 seconds.

**Rules:** take inspiration from layout, UX and structure only. Do NOT copy any text, images, logos, icons, brand names or code from these sites. All copy must be original and written for Kishore Car Travels.

## 1. Tech stack (use the latest stable versions)

- **Vite + React 19 + TypeScript**
- **React Router v7 in FRAMEWORK mode** (`@react-router/dev` Vite plugin) with file-based routes in `app/routes`
- **Pre-render every route to static HTML at build time** using `prerender` in `react-router.config.ts`, with `ssr: false`. The prerender list must include every `/services/:slug` and `/packages/:slug`, generated from the data files. This step is required: the site must be fully crawlable HTML for Google, not an empty SPA shell.
- **SEO per route** through the route `meta` export (title, description, Open Graph, Twitter, canonical) and `links` export
- **Tailwind CSS v4** through the `@tailwindcss/vite` plugin (CSS-first `@theme` config in `app.css`, no `tailwind.config.js`)
- **shadcn/ui** (Vite setup) for Button, Card, Tabs, Accordion, Dialog, Sheet (mobile menu), Select, Input, Textarea, Calendar/Popover (date picker) and Sonner (toasts)
- **Motion** (`motion/react`) for subtle scroll-reveal and hover animations. Respect `prefers-reduced-motion`.
- **lucide-react** for icons
- **React Hook Form + Zod** for the enquiry/booking form
- **Fonts:** self-hosted with `@fontsource`. Use `Cinzel` or `Playfair Display` for headings (matches the serif logo) and `Inter` or `Montserrat` for body text. Preload the heading font.
- **Images:** optimized WebP/AVIF (use `vite-imagetools` or pre-optimized files in `/public`). Every image gets explicit `width`/`height` and `loading="lazy"`. The hero image gets `fetchpriority="high"` and is preloaded.
- Deploy target: **Vercel**, static output (`build/client`). No database, no auth, no server.

## 2. Brand

- Primary blue: `#0D3B95`. Deep blue for footer and dark sections: `#082A6B`. Orange accent: `#FD5403`. Light orange for hovers: `#FF7A33`. Background: `#F7F8FB`. Text: `#1A1A1A`, muted `#5B6472`.
- Feel: energetic, reliable, friendly, the trustworthy local cab service. Bold and clean, not luxury-ornate.
- Orange is the action colour: CTAs, icons, highlights, road-dash dividers. Blue carries headers, the footer and dark sections.
- Rounded-2xl cards, soft shadows, plenty of whitespace. Use a subtle dashed-road motif (orange dashes) as section dividers to echo the logo.
- Headings: `Montserrat` ExtraBold (matches the logo). Body: `Inter`.
- Logo files are in `/public/brand/`:
  - `logo-horizontal.svg` for the navbar on light backgrounds
  - `logo-horizontal-white.svg` for the navbar over the hero or on blue
  - `logo-full-white.svg` for the footer
  - `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `android-chrome-192.png`, `android-chrome-512.png`, `og-image.png`, all wired into `app/root.tsx` `links`/`meta`
  - `theme-color`: `#0D3B95`

## 3. Business data

Put **all** business data in one file, `app/data/site.ts`, so it's easy to edit later:

```ts
name: "Kishore Car Travels"
phones: ["+91 94900 91480", "+91 96189 83480"]
whatsapp: "919618983480"          // TODO: confirm which number has WhatsApp
email: "kishorecartravels123@gmail.com"
address: "H.No. 10-1-92/1, Vivekananda School Line, Mamillagudem, Khammam, Telangana 507001"
mapQuery: "Mamillagudem, Khammam, Telangana 507001"
hours: "Available 24/7"           // TODO: confirm with client
instagram: "https://www.instagram.com/banothkishore_"
facebook: "https://www.facebook.com/kishor.banoth.77"
```

Render any empty social link as nothing. Never show a broken icon.

**Services, fleet and packages (placeholder content: client hasn't sent the final list, so keep it data-driven in `app/data/services.ts`, `fleet.ts`, `routes.ts` and `packages.ts`):**

- **Services:** Local Taxi in Khammam, Outstation Trips (one-way and round trip), Airport Pickup & Drop (Hyderabad RGIA and Vijayawada Gannavaram), Temple & Pilgrimage Trips, Wedding & Function Cars, Corporate / Employee Travel, Tempo Traveller for Groups, Driver-only / Hourly Rental
- **Fleet:** Sedan (Dzire/Etios, 4+1), SUV (Ertiga, 6+1), Innova / Innova Crysta (7+1), Tempo Traveller (12 seater). Each has: name, image, seats, bags, AC, a "Best for" line, an optional `perKm` and `startingPrice` (show "Call for best price" when empty).
- **Popular routes from Khammam** (each gets its own pre-rendered page, which is great for local SEO): Khammam → Hyderabad, Khammam → Hyderabad Airport, Khammam → Vijayawada, Khammam → Bhadrachalam, Khammam → Warangal, Khammam → Suryapet, Khammam → Kothagudem. Each route has: from, to, approx distance, approx time, highlights/stops, and an optional fare per vehicle. Mark distances and fares `// TODO: verify`.
- **Trip packages:** Bhadrachalam Sri Rama Temple, Papikondalu, Kinnerasani, Vijayawada Kanaka Durga, Tirupati, Srisailam, Yadagirigutta. Each has: title, duration, highlights[], image, `startingPrice?`.

Use high-quality royalty-free images (Unsplash) as placeholders and mark them `// TODO: replace with client photos`.

## 4. Pages and routes

1. `/` Home
2. `/services` and `/services/:slug`
3. `/fleet` with vehicle cards and a filter by seats (4 / 7 / 12)
4. `/routes` and `/routes/:slug` (e.g. `/routes/khammam-to-hyderabad`) showing a distance/time card, a fare table per vehicle, a stops timeline, FAQs and a CTA
5. `/packages` and `/packages/:slug` (itinerary timeline, highlights, inclusions/exclusions, enquiry CTA)
6. `/about`
7. `/contact`
8. `/privacy-policy`, `/terms` and `/cancellation-policy` (simple, standard text)
9. Custom branded 404 page (catch-all `$.tsx` route plus a root `ErrorBoundary`)

Every dynamic route must appear in the `prerender` list (read slugs from `app/data`).

## 5. Home page sections, in order

1. **Sticky navbar:** transparent over the hero with the white logo, turning solid white with the colour logo and a shadow on scroll. Links: Home, Services, Fleet, Routes, Packages, About, Contact. An orange **"Call Now"** button. On mobile, a shadcn Sheet menu.
2. **Hero:** full-height image of a car on an open highway under a blue gradient overlay.
   - Headline: "Safe Rides. Fair Prices. Anytime." Subline: "Trusted car travels from Khammam — local, outstation, airport & temple trips."
   - **Quick enquiry card** with tabs (**Local / Outstation / Airport / Temple Trip**) and fields for pickup, drop, date and time, vehicle, name and phone. On submit it builds a pre-filled WhatsApp message and opens `wa.me`. No backend.
   - Trust chips: "Experienced Drivers", "Clean AC Cars", "No Hidden Charges", "On-time Pickup"
3. **Stats strip (blue):** animated count-up numbers (Happy Customers, Trips Completed, Years of Service, Cities Covered). Mark these `// TODO: confirm with client`.
4. **Services grid:** 8 cards, each with an orange icon, title, one line of text and a link.
5. **Our fleet:** vehicle cards showing seats and bags icons, AC badge, "Best for" line, and **Call** and **WhatsApp** buttons.
6. **Popular routes from Khammam:** route cards showing From → To, distance, time and "Starting ₹X / Get Quote", linking to the route pages.
7. **Temple & tour packages:** image cards with a duration badge and an Enquire button.
8. **Why choose us:** 6 points: local Khammam drivers who know every route, well-maintained vehicles, transparent fares, punctual, safe for families and women travellers, customised trips.
9. **How it works:** 3 steps: Call/WhatsApp → Confirm car & fare → Enjoy your ride.
10. **Testimonials:** carousel of placeholder review cards. Mark them `TODO`.
11. **FAQ:** shadcn Accordion with 6–8 questions on fares, driver bata, tolls and parking, night charges, advance payment, cancellation, and how per-km outstation billing works.
12. **CTA banner:** orange-to-blue background: "Need a car right now? We're just one call away." Buttons: Call and WhatsApp.
13. **Footer (deep blue):** white logo, a short about line, quick links, services, popular routes, contact details (click-to-call, mailto, address with a Google Maps link), Instagram and Facebook icons, and the copyright line.

## 6. Conversion features (must-have)

- **Floating WhatsApp button** at bottom-right with a pulse animation on every page.
- **Mobile bottom action bar** (below the `md` breakpoint) that's fixed, with two halves: Call | WhatsApp.
- Every phone number is a `tel:` link. Show both numbers on the contact page.
- Each vehicle, route and package "Enquire" button opens WhatsApp with a message pre-filled with that item's name.
- The contact page has the full enquiry form (React Hook Form + Zod) that sends via WhatsApp, an embedded Google Map for Mamillagudem, Khammam, and contact cards.

## 7. SEO and performance

- Per-route `meta` export with title, description, Open Graph and Twitter tags. Use `og-image.png`.
- Title pattern: `{Page} | Kishore Car Travels – Car Rentals & Taxi Service in Khammam`
- Target local keywords naturally: "car travels in Khammam", "taxi service Khammam", "Khammam to Hyderabad cab", "Khammam to Bhadrachalam taxi", "outstation cabs Khammam", "Khammam to Hyderabad airport cab", "Khammam to Vijayawada car rental".
- **JSON-LD:** `TaxiService` + `LocalBusiness` with name, phones, address, `openingHours` (from site data), `sameAs` [Instagram, Facebook] and logo. Add `FAQPage` schema on pages with FAQs. Inject JSON-LD with a `<script type="application/ld+json">` in the route component so it lands in the pre-rendered HTML.
- Generate `sitemap.xml` at build time from the route list and data files (small Node script or `vite-plugin-sitemap`). Put `robots.txt` and `manifest.webmanifest` in `/public`.
- Lighthouse target: 95+ on Performance, Accessibility, Best Practices and SEO on mobile. LCP hero image is preloaded with `fetchpriority="high"`. Route-level code splitting stays on (the default). No layout shift.
- Accessibility: semantic HTML, alt text on every image, visible orange focus rings, WCAG AA contrast (orange text only at large/bold sizes or on blue; never small orange text on white).

## 8. Code quality

- Folder structure: `app/routes`, `app/components/{layout,sections,ui,shared}`, `app/data`, `app/lib` (with `whatsapp.ts` helper `buildWhatsAppLink(message)`)
- Reusable components: `SectionHeading` (orange eyebrow text + blue title + orange underline), `ServiceCard`, `FleetCard`, `PackageCard`, `CTAButtons`, `WhatsAppFab`, `MobileActionBar`
- No hard-coded business data inside components. Everything comes from `app/data/*`.
- ESLint + Prettier, strict TypeScript, and a clean `npm run build` with zero errors and zero warnings.
- A README with setup and deploy steps, plus a note on where to edit content.

## 9. Deliverables

Build the full project and run `npm run build`. Confirm that `build/client` contains a pre-rendered `index.html` for every route with the real page content inside it (not an empty `<div id="root">`). Add a `vercel.json` if Vercel needs one for static output. Then list:
1. The file tree
2. Every `TODO` the client still needs to supply (photos, final services list, prices, stats, testimonials, business hours)
