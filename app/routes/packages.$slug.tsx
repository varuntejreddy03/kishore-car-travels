import { Check, Clock, MessageCircle, X } from "lucide-react";
import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { Link, useLoaderData } from "react-router";
import { CtaBanner } from "../components/sections";
import { CTAButtons } from "../components/shared";
import { getPackage } from "../data/packages";
import { buildWhatsAppLink } from "../lib/whatsapp";
import { Button } from "../components/ui/button";
import {
  BRAND_SUFFIX,
  JsonLd,
  metaDescriptors,
  SITE_URL,
} from "./seo";

const inr = (n: number) => `\u20B9${n.toLocaleString("en-IN")}`;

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
    title: pkg.title,
    description: `${pkg.title} — ${pkg.duration} tour package from Khammam with Kishore Car Travels. ${pkg.highlights[0] ?? ""} Clean AC car, experienced driver and doorstep pickup. Enquire on WhatsApp for the fare.`,
    path: `/packages/${pkg.slug}`,
  });
};

export default function PackageDetail() {
  const { pkg } = useLoaderData<typeof loader>();
  const message = `Hello Kishore Car Travels! I would like to enquire about the ${pkg.title} (${pkg.duration}) package. Please share the details and fare.`;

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
    offers: {
      "@type": "Offer",
      price: pkg.startingPrice,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/packages/${pkg.slug}`,
    },
    provider: {
      "@type": "LocalBusiness",
      name: "Kishore Car Travels",
      url: SITE_URL,
    },
  };

  return (
    <main>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={pkg.image}
            alt={pkg.imageAlt}
            width={1200}
            height={600}
            loading="lazy"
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
            <p className="font-display text-2xl font-extrabold text-white">
              {pkg.startingPrice ? `Starting ${inr(pkg.startingPrice)}` : "Get Quote"}
            </p>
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
              <p className="mt-5 border-t border-slate-200 pt-4 text-sm leading-relaxed text-muted">
                Driver bata, tolls, parking and permits are not included in
                the package price — they are charged at actuals and confirmed
                before the trip, so there are no surprises.
              </p>
            </div>
          </div>
        </section>

        {/* Enquire CTA */}
        <section className="pb-16 sm:pb-20">
          <div className="rounded-3xl bg-brand px-6 py-10 text-center shadow-lg sm:px-12">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Book the {pkg.title} trip
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              {pkg.startingPrice
                ? `Starting at ${inr(pkg.startingPrice)} — the exact fare depends on the vehicle and your dates. `
                : "The fare depends on the vehicle and your dates. "}
              Message us on WhatsApp and we will confirm everything in writing.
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
