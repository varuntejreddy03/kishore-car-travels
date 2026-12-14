import { Check, Clock, MessageCircle, X } from "lucide-react";
import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { Link, useLoaderData } from "react-router";
import { CtaBanner } from "../components/sections";
import { CTAButtons } from "../components/shared";
import { getPackage, packages } from "../data/packages";
import { routes } from "../data/routes";
import { buildWhatsAppLink } from "../lib/whatsapp";
import { Button } from "../components/ui/button";
import {
  breadcrumbJsonLd,
  BRAND_SUFFIX,
  JsonLd,
  metaDescriptors,
  RelatedLinks,
} from "./seo";

export function loader({ params }: LoaderFunctionArgs) {
  const pkg = getPackage(params.slug ?? "");
  if (!pkg) {
    throw new Response("Package not found", { status: 404 });
  }
  return { pkg };
}

export const meta: MetaFunction<typeof loader> = ({ loaderData }) => {
  if (!loaderData?.pkg) {
    return [{ title: `Package Not Found | ${BRAND_SUFFIX}` }];
  }
  const { pkg } = loaderData;
  return metaDescriptors({
    title: `${pkg.title} Package from Khammam`,
    image: pkg.image,
    imageAlt: pkg.imageAlt,
    description: `${pkg.title} — ${pkg.duration} tour package from Khammam with Kishore Car Travels. ${pkg.highlights[0] ?? ""} Clean AC car, experienced driver and doorstep pickup. Call or WhatsApp to book this trip.`,
    path: `/packages/${pkg.slug}`,
  });
};

export default function PackageDetail() {
  const { pkg } = useLoaderData<typeof loader>();
  const message = `Hello Kishore Car Travels! I would like to enquire about the ${pkg.title} (${pkg.duration}) package. Please share the trip details.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: `${pkg.title} — ${pkg.duration} tour package from Khammam. ${pkg.highlights.join(" ")}`,
    image: pkg.image,
    itinerary: {
      "@type": "ItemList",
      itemListElement: pkg.itinerary.map((step, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${step.day} — ${step.title}`,
        description: step.detail,
      })),
    },
    provider: { "@id": "https://kishore-car-travels.vercel.app/#business" },
  };
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      jsonLd,
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Packages", path: "/packages" },
        { name: pkg.title, path: `/packages/${pkg.slug}` },
      ]),
    ],
  };

  return (
    <main>
      <JsonLd data={jsonLdGraph} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={pkg.image}
            alt={pkg.imageAlt}
            width={1200}
            height={600}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/70 via-brand/60 to-brand-deep/90" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            {" / "}
            <Link to="/packages" className="hover:text-white">
              Packages
            </Link>
            {" / "}
            <span className="text-white">{pkg.title}</span>
          </nav>
          <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {pkg.duration}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            {pkg.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
            {pkg.highlights[0]}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" variant="orange">
              <a
                href={buildWhatsAppLink(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Highlights */}
        <section aria-labelledby="highlights-heading" className="py-12 sm:py-16">
          <h2
            id="highlights-heading"
            className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
          >
            Trip highlights
          </h2>
          <div className="road-divider mt-4" aria-hidden="true" />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {pkg.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 rounded-2xl bg-cream p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-base leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Itinerary timeline */}
        <section aria-labelledby="itinerary-heading" className="pb-12 sm:pb-16">
          <h2
            id="itinerary-heading"
            className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
          >
            Day-by-day plan
          </h2>
          <div className="road-divider mt-4" aria-hidden="true" />
          <ol className="mt-8 max-w-3xl">
            {pkg.itinerary.map((step, index) => (
              <li key={`${step.day}-${step.title}`} className="relative flex gap-4 pb-8 last:pb-0">
                {index < pkg.itinerary.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] border-l-2 border-dashed border-accent/60"
                  />
                )}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm font-extrabold text-white">
                  {index + 1}
                </span>
                <div className="pt-1">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-accent">
                    {step.day}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-brand">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Inclusions vs exclusions */}
        <section aria-labelledby="included-heading" className="pb-12 sm:pb-16">
          <h2
            id="included-heading"
            className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
          >
            What&rsquo;s included &amp; what&rsquo;s not
          </h2>
          <div className="road-divider mt-4" aria-hidden="true" />
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6">
              <h3 className="font-display text-lg font-bold text-brand">
                Included
              </h3>
              <ul className="mt-4 space-y-3">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-cream p-6">
              <h3 className="font-display text-lg font-bold text-brand">
                Not included
              </h3>
              <ul className="mt-4 space-y-3">
                {pkg.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-muted">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <RelatedLinks
          heading="More tour packages and routes from Khammam"
          links={[
            ...packages
              .filter((p) => p.slug !== pkg.slug)
              .slice(0, 3)
              .map((p) => ({
                to: `/packages/${p.slug}`,
                label: `${p.title} package from Khammam`,
                note: p.duration,
              })),
            ...routes.slice(0, 3).map((r) => ({
              to: `/routes/${r.slug}`,
              label: `${r.from} to ${r.to} cab`,
              note: r.distanceKm ? `${r.distanceKm} km from Khammam.` : undefined,
            })),
          ]}
        />

        {/* Enquire CTA */}
        <section className="pb-16 sm:pb-20">
          <div className="rounded-3xl bg-brand px-6 py-10 text-center shadow-lg sm:px-12">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Book the {pkg.title} trip
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Tell us your dates and group size — message us on WhatsApp and
              we will confirm your booking in writing.
            </p>
            <div className="mt-6 flex flex-wrap justify-center">
              <CTAButtons message={message} size="lg" />
            </div>
          </div>
        </section>
      </div>
      <CtaBanner />
    </main>
  );
}
