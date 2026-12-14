import { Check } from "lucide-react";
import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { Link, useLoaderData } from "react-router";
import { CtaBanner } from "../components/sections";
import { CTAButtons, FleetCard, SectionHeading } from "../components/shared";
import { vehicles } from "../data/fleet";
import { getService, services } from "../data/services";
import { routes } from "../data/routes";
import {
  breadcrumbJsonLd,
  BRAND_SUFFIX,
  faqJsonLd,
  FaqAccordion,
  JsonLd,
  metaDescriptors,
  RelatedLinks,
  serviceJsonLd,
} from "./seo";

/** Which vehicles suit each service (by slug); falls back to all 4. */
const SERVICE_VEHICLES: Record<string, string[]> = {
  "local-taxi-khammam": ["sedan", "suv"],
  "outstation-trips": ["sedan", "suv", "innova"],
  "airport-pickup-drop": ["sedan", "suv", "innova"],
  "temple-pilgrimage-trips": ["suv", "innova", "tempo-traveller"],
  "wedding-function-cars": ["sedan", "innova", "tempo-traveller"],
  "corporate-employee-travel": ["sedan", "suv", "innova"],
  "tempo-traveller-groups": ["tempo-traveller", "innova"],
  "driver-hourly-rental": ["sedan", "suv"],
};

export function loader({ params }: LoaderFunctionArgs) {
  const service = getService(params.slug ?? "");
  if (!service) {
    throw new Response("Service not found", { status: 404 });
  }
  // Return only the slug: the service object contains `icon`, a React
  // component, which cannot survive loader-data serialisation during
  // prerendering. The component re-resolves the full record below.
  return { slug: service.slug };
}

export const meta: MetaFunction<typeof loader> = ({ loaderData }) => {
  const service = loaderData ? getService(loaderData.slug) : undefined;
  if (!service) {
    return [{ title: `Service Not Found | ${BRAND_SUFFIX}` }];
  }
  const seoTitles: Record<string, string> = {
    "outstation-trips": "Outstation Cab Trips from Khammam",
    "airport-pickup-drop": "Khammam to Hyderabad Airport Cab – Pickup & Drop",
    "temple-pilgrimage-trips": "Temple Tour Cars from Khammam",
    "wedding-function-cars": "Wedding Car Hire in Khammam",
    "corporate-employee-travel": "Corporate & Employee Travel in Khammam",
    "tempo-traveller-groups": "Tempo Traveller Hire in Khammam for Groups",
    "driver-hourly-rental": "Hourly Car Rental with Driver in Khammam",
  };
  return metaDescriptors({
    title: seoTitles[service.slug] ?? service.title,
    image: service.image,
    imageAlt: service.imageAlt,
    description: `${service.short} Book ${service.title.toLowerCase()} with Kishore Car Travels — taxi service Khammam with clean AC cars, experienced local drivers and bookings confirmed on WhatsApp before the trip.`,
    path: `/services/${service.slug}`,
  });
};

export default function ServiceDetail() {
  const { slug } = useLoaderData<typeof loader>();
  const service = getService(slug);
  if (!service) {
    // The loader already 404s on an unknown slug; this is unreachable.
    throw new Response("Service not found", { status: 404 });
  }
  const Icon = service.icon;
  const fitSlugs = SERVICE_VEHICLES[service.slug] ?? vehicles.map((v) => v.slug);
  const fitVehicles = vehicles.filter((vehicle) => fitSlugs.includes(vehicle.slug));
  const message = `Hello Kishore Car Travels! I would like to book ${service.title}. Please share the booking details.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      serviceJsonLd({
        name: service.title,
        description: service.description,
        path: `/services/${service.slug}`,
        image: service.image,
      }),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.title, path: `/services/${service.slug}` },
      ]),
      faqJsonLd(service.faqs),
    ],
  };

  return (
    <main>
      <JsonLd data={jsonLd} />

      {/* Hero band */}
      <section className="relative overflow-hidden bg-brand-deep">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={service.image}
            alt={service.imageAlt}
            width={1200}
            height={600}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/70 via-brand/60 to-brand-deep/90" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            {" / "}
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            {" / "}
            <span className="text-white">{service.title}</span>
          </nav>
          <div className="mt-6 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
              <Icon className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {service.title}
            </h1>
          </div>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            {service.short}
          </p>
          <div className="mt-8">
            <CTAButtons message={message} size="lg" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* About the service */}
        <section className="py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-brand sm:text-3xl">
                About this service
              </h2>
              <div className="road-divider mt-4" aria-hidden="true" />
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {service.description}
              </p>
              <p className="mt-5 rounded-2xl bg-cream p-5 text-base leading-relaxed">
                <span className="font-semibold text-ink">Best for: </span>
                <span className="text-muted">{service.bestFor}</span>
              </p>
            </div>
            <div>
              <img
                src={service.image}
                alt={service.imageAlt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-2xl object-cover shadow-sm"
              />
            </div>
          </div>
        </section>

        {/* What's included */}
        <section aria-labelledby="included-heading" className="pb-12 sm:pb-16">
          <h2
            id="included-heading"
            className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
          >
            What&rsquo;s included
          </h2>
          <div className="road-divider mt-4" aria-hidden="true" />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-2xl bg-cream p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Vehicles that fit */}
        <section aria-labelledby="fleet-heading" className="pb-12 sm:pb-16">
          <SectionHeading
            eyebrow="Vehicles that fit"
            title="Cars for this trip"
            sub="These are the vehicles most people choose for this service. Call or WhatsApp to book this trip."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fitVehicles.map((vehicle) => (
              <FleetCard key={vehicle.slug} vehicle={vehicle} />
            ))}
          </div>
        </section>

        <FaqAccordion faqs={service.faqs} />

        <RelatedLinks
          heading="More ways to travel from Khammam"
          links={[
            ...services
              .filter((s) => s.slug !== service.slug)
              .slice(0, 3)
              .map((s) => ({
                to: `/services/${s.slug}`,
                label: s.title,
                note: s.short,
              })),
            ...routes.slice(0, 3).map((r) => ({
              to: `/routes/${r.slug}`,
              label: `${r.from} to ${r.to} cab`,
              note: r.distanceKm
                ? `${r.distanceKm} km${r.timeHrs ? `, about ${r.timeHrs}` : ""} — one-way and round trips.`
                : "One-way and round trips from Khammam.",
            })),
          ]}
        />

        {/* Enquire CTA */}
        <section className="pb-16 sm:pb-20">
          <div className="rounded-3xl bg-brand px-6 py-10 text-center shadow-lg sm:px-12">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Ready to book {service.title.toLowerCase()}?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Tell us your date and plan on WhatsApp — we will confirm the car
              and your booking in writing.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <CTAButtons message={message} size="lg" />
            </div>
          </div>
        </section>
      </div>
      <CtaBanner />
    </main>
  );
}
