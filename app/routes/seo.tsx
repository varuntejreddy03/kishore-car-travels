import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { Link } from "react-router";
import { site } from "../data/site";
import type { MetaFunction } from "react-router";

/**
 * Shared SEO helpers for route pages. This file is NOT a route — routes
 * are configured explicitly in app/routes.ts, so it is never rendered
 * as a page on its own.
 */

// Canonical domain: the live Vercel domain. The custom domain
// kishorecartravels.in is unconfirmed, so canonicals/OG/sitemap must
// point at the domain that actually serves the site. Switch this one
// constant (plus scripts/generate-sitemap.mjs + public/robots.txt)
// when the custom domain is connected.
export const SITE_URL = "https://kishore-car-travels.vercel.app";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const BRAND_SUFFIX = "Kishore Car Travels, Khammam";

export type PageMetaArgs = {
  title: string;
  description: string;
  path: string;
  /** Absolute or root-relative share image; defaults to the brand OG image. */
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
};

/** The meta descriptor array for a page (title, description, OG, Twitter, canonical). */
export function metaDescriptors({
  title,
  description,
  path,
  image,
  imageAlt,
  noindex,
}: PageMetaArgs) {
  const fullTitle = title.includes("Kishore Car Travels")
    ? title
    : `${title} | ${BRAND_SUFFIX}`;
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const shareImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : OG_IMAGE;
  const shareAlt =
    imageAlt ?? "Kishore Car Travels – car rentals and taxi service in Khammam";
  return [
    { title: fullTitle },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large, max-snippet:-1",
    },
    { name: "geo.region", content: "IN-TG" },
    { name: "geo.placename", content: "Khammam" },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Kishore Car Travels" },
    { property: "og:locale", content: "en_IN" },
    { property: "og:url", content: url },
    { property: "og:image", content: shareImage },
    { property: "og:image:alt", content: shareAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: shareImage },
    { name: "twitter:image:alt", content: shareAlt },
    { tagName: "link", rel: "canonical", href: url },
  ];
}

export function makeMeta(args: PageMetaArgs): MetaFunction {
  return () => metaDescriptors(args);
}

/** Renders a JSON-LD script tag (lands in the pre-rendered HTML). */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function localBusinessJsonLd() {
  return {
    "@type": ["TaxiService", "LocalBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: site.name,
    description:
      "Car travels and taxi service in Khammam, Telangana — local taxi, outstation cabs, Khammam to Hyderabad airport pickup and drop, temple tours, wedding cars and Tempo Traveller hire with experienced local drivers.",
    url: SITE_URL,
    telephone: site.phones,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "H.No. 10-1-92/1, Vivekananda School Line, Mamillagudem",
      addressLocality: "Khammam",
      addressRegion: "Telangana",
      postalCode: "507001",
      addressCountry: "IN",
    },
    areaServed: [
      "Khammam",
      "Hyderabad",
      "Vijayawada",
      "Bhadrachalam",
      "Warangal",
      "Suryapet",
      "Kothagudem",
      "Telangana",
      "Andhra Pradesh",
    ].map((name) => ({ "@type": "Place", name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.primaryPhone,
      contactType: "reservations",
      areaServed: "IN",
      availableLanguage: ["en", "te", "hi"],
    },
    hasMap: site.mapsUrl,
    logo: `${SITE_URL}/brand/logo-horizontal.svg`,
    image: OG_IMAGE,
    sameAs: [site.instagram, site.facebook].filter(Boolean),
  };
}

export function webSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Kishore Car Travels",
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function serviceJsonLd(args: {
  name: string;
  description: string;
  path: string;
  image?: string;
}) {
  return {
    "@type": "Service",
    name: args.name,
    description: args.description,
    url: `${SITE_URL}${args.path}`,
    ...(args.image ? { image: args.image } : {}),
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "Place", name: "Khammam, Telangana" },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

/** Blue page header band used by the index/detail pages. */
export function PageHeader({
  eyebrow,
  title,
  sub,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  breadcrumb?: { name: string; path: string }[];
}) {
  return (
    <section className="bg-brand-deep">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              {breadcrumb.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  {i > 0 ? <span aria-hidden="true">/</span> : null}
                  {i === breadcrumb.length - 1 ? (
                    <span aria-current="page" className="text-white">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link to={crumb.path} className="hover:text-white">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent-light">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {sub ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {sub}
          </p>
        ) : null}
      </div>
    </section>
  );
}

/** Contextual internal links to related pages (SEO + discovery). */
export function RelatedLinks({
  heading,
  links,
}: {
  heading: string;
  links: { to: string; label: string; note?: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="pb-12 sm:pb-16">
      <h2
        id="related-heading"
        className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
      >
        {heading}
      </h2>
      <div className="road-divider mt-4" aria-hidden="true" />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="block h-full rounded-2xl bg-cream p-4 transition-colors hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="font-semibold text-brand">{link.label}</span>
              {link.note ? (
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  {link.note}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Shared FAQ accordion (shadcn Accordion) for detail pages. */
export function FaqAccordion({
  faqs,
  heading = "Frequently asked questions",
}: {
  faqs: { q: string; a: string }[];
  heading?: string;
}) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq-heading" className="py-12 sm:py-16">
      <h2
        id="faq-heading"
        className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
      >
        {heading}
      </h2>
      <div className="road-divider mt-4" aria-hidden="true" />
      <Accordion type="single" collapsible className="mt-2 w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={faq.q} value={`faq-${index}`}>
            <AccordionTrigger className="text-base">{faq.q}</AccordionTrigger>
            <AccordionContent>
              <p className="text-base leading-relaxed">{faq.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
