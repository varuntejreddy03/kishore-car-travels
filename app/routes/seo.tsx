import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { site } from "../data/site";
import type { MetaFunction } from "react-router";

/**
 * Shared SEO helpers for route pages. This file is NOT a route — routes
 * are configured explicitly in app/routes.ts, so it is never rendered
 * as a page on its own.
 */

// NOTE: placeholder domain — confirm the real domain with the client.
export const SITE_URL = "https://kishorecartravels.in";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const BRAND_SUFFIX =
  "Kishore Car Travels – Car Rentals & Taxi Service in Khammam";

export type PageMetaArgs = {
  title: string;
  description: string;
  path: string;
};

/** The meta descriptor array for a page (title, description, OG, Twitter, canonical). */
export function metaDescriptors({ title, description, path }: PageMetaArgs) {
  const fullTitle = `${title} | ${BRAND_SUFFIX}`;
  const url = `${SITE_URL}${path}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: OG_IMAGE },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE },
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
    "@context": "https://schema.org",
    "@type": ["TaxiService", "LocalBusiness"],
    name: site.name,
    description:
      "Car rentals and taxi service in Khammam — local taxi, outstation trips, airport pickup & drop and temple tours.",
    url: SITE_URL,
    telephone: site.phones,
    email: site.email,
    address: site.address,
    openingHours: "Mo-Su 00:00-24:00",
    priceRange: "₹₹",
    logo: `${SITE_URL}/brand/logo-horizontal.svg`,
    image: OG_IMAGE,
    sameAs: [site.instagram, site.facebook].filter(Boolean),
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
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <section className="bg-brand-deep">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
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
