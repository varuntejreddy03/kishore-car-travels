import { ArrowRight, Check, Clock, MapPin, MessageCircle, Route as RouteIcon } from "lucide-react";
import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { Link, useLoaderData } from "react-router";
import { CtaBanner } from "../components/sections";
import { CTAButtons } from "../components/shared";
import { getRoute, routes } from "../data/routes";
import { packages } from "../data/packages";
import { buildWhatsAppLink } from "../lib/whatsapp";
import { Button } from "../components/ui/button";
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

export function loader({ params }: LoaderFunctionArgs) {
  const route = getRoute(params.slug ?? "");
  if (!route) {
    throw new Response("Route not found", { status: 404 });
  }
  return { route };
}

export const meta: MetaFunction<typeof loader> = ({ loaderData }) => {
  if (!loaderData?.route) {
    return [{ title: `Route Not Found | ${BRAND_SUFFIX}` }];
  }
  const { route } = loaderData;
  const distance = route.distanceKm ? `${route.distanceKm} km` : "";
  const time = route.timeHrs ? `, about ${route.timeHrs}` : "";
  return metaDescriptors({
    title: `${route.from} to ${route.to} Cab`,
    description: `${route.title} cab with Kishore Car Travels — taxi service Khammam${distance ? `, ${distance}` : ""}${time}. Vehicles for every group size, stops on the way and on-time pickup. Call or WhatsApp to book this trip.`,
    path: `/routes/${route.slug}`,
    image: route.image,
    imageAlt: route.imageAlt,
  });
};

export default function RouteDetail() {
  const { route } = useLoaderData<typeof loader>();
  const bookingMessage = `Hello Kishore Car Travels! I need a cab from ${route.from} to ${route.to}. Please share the booking details.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Trip",
        name: route.title,
        description: `${route.title} by cab from Khammam with Kishore Car Travels.`,
        itinerary: {
          "@type": "ItemList",
          itemListElement: route.stops.map((stop, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: stop.name,
            description: stop.note,
          })),
        },
        provider: { "@id": "https://kishore-car-travels.vercel.app/#business" },
      },
      serviceJsonLd({
        name: `${route.from} to ${route.to} cab`,
        description: `${route.title} cab from Khammam with Kishore Car Travels — one-way drops and round trips with clean AC cars and experienced drivers.`,
        path: `/routes/${route.slug}`,
        image: route.image,
      }),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Routes", path: "/routes" },
        { name: route.title, path: `/routes/${route.slug}` },
      ]),
      faqJsonLd(route.faqs),
    ],
  };

  return (
    <main>
      <JsonLd data={jsonLd} />

      {/* Hero band */}
      <section className="relative overflow-hidden bg-brand-deep">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={route.image}
            alt={route.imageAlt}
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
            <Link to="/routes" className="hover:text-white">
              Routes
            </Link>
            {" / "}
            <span className="text-white">{route.title}</span>
          </nav>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-lg font-semibold text-white/85">
            <MapPin className="h-5 w-5 text-accent-light" aria-hidden="true" />
            {route.from}
            <ArrowRight className="h-5 w-5 text-accent-light" aria-hidden="true" />
            {route.to}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            {route.from} to {route.to} Cab
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
            One-way drops and round trips from Khammam, with a clean AC car
            and a driver who knows the road. Call or WhatsApp to book
            this trip.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButtons message={bookingMessage} size="lg" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Distance / time */}
        <section
          aria-label="Route summary"
          className="grid gap-4 py-10 sm:grid-cols-2 sm:py-12"
        >
          <div className="rounded-2xl bg-cream p-6 text-center">
            <RouteIcon className="mx-auto h-6 w-6 text-accent" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Distance
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-brand">
              {route.distanceKm ? `${route.distanceKm} km` : "Ask for distance"}
            </p>
            {!route.distanceKm && (
              <p className="mt-1 text-xs text-muted">TODO: verify</p>
            )}
          </div>
          <div className="rounded-2xl bg-cream p-6 text-center">
            <Clock className="mx-auto h-6 w-6 text-accent" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Travel time
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-brand">
              {route.timeHrs ?? "Ask for travel time"}
            </p>
            {!route.timeHrs && (
              <p className="mt-1 text-xs text-muted">TODO: verify</p>
            )}
          </div>
        </section>

        <div className="grid gap-12 pb-4 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Vehicles */}
          <section aria-labelledby="vehicles-heading">
            <h2
              id="vehicles-heading"
              className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
            >
              Vehicles for this route
            </h2>
            <div className="road-divider mt-4" aria-hidden="true" />
            <ul className="mt-6 space-y-3">
              {route.vehicles.map((vehicle) => (
                <li
                  key={vehicle}
                  className="flex items-center gap-3 rounded-2xl bg-cream px-5 py-4 font-medium"
                >
                  <Check className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  {vehicle}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Choose the vehicle that fits your group and luggage. Call or
              WhatsApp to book this trip.
            </p>
            <div className="mt-5">
              <Button asChild variant="orange" size="lg">
                <a
                  href={buildWhatsAppLink(bookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book on WhatsApp
                </a>
              </Button>
            </div>
          </section>

          {/* Stops timeline */}
          <section aria-labelledby="stops-heading">
            <h2
              id="stops-heading"
              className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
            >
              Stops on the way
            </h2>
            <div className="road-divider mt-4" aria-hidden="true" />
            <ol className="mt-6">
              {route.stops.map((stop, index) => (
                <li key={stop.name} className="relative flex gap-4 pb-8 last:pb-0">
                  {index < route.stops.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] border-l-2 border-dashed border-accent/60"
                    />
                  )}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm font-extrabold text-white">
                    {index + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-lg font-bold text-brand">
                      {stop.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {stop.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Highlights */}
        <section aria-labelledby="highlights-heading" className="py-12 sm:py-16">
          <h2
            id="highlights-heading"
            className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
          >
            Why this route works with us
          </h2>
          <div className="road-divider mt-4" aria-hidden="true" />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {route.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 rounded-2xl bg-cream p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-base leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        <FaqAccordion faqs={route.faqs} />

        <RelatedLinks
          heading="More cab routes and trips from Khammam"
          links={[
            ...routes
              .filter((r) => r.slug !== route.slug)
              .slice(0, 3)
              .map((r) => ({
                to: `/routes/${r.slug}`,
                label: `${r.from} to ${r.to} cab`,
                note: r.distanceKm
                  ? `${r.distanceKm} km${r.timeHrs ? `, about ${r.timeHrs}` : ""}.`
                  : "One-way and round trips.",
              })),
            ...packages.slice(0, 3).map((pkg) => ({
              to: `/packages/${pkg.slug}`,
              label: `${pkg.title} package from Khammam`,
              note: pkg.duration,
            })),
          ]}
        />

        <section className="pb-16 sm:pb-20">
          <div className="rounded-3xl bg-brand px-6 py-10 text-center shadow-lg sm:px-12">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Book your {route.from} to {route.to} cab
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              One message is all it takes — we will confirm the car, the
              pickup time and your booking.
            </p>
            <div className="mt-6 flex flex-wrap justify-center">
              <CTAButtons message={bookingMessage} size="lg" />
            </div>
          </div>
        </section>
      </div>
      <CtaBanner />
    </main>
  );
}
