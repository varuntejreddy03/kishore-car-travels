import { ArrowRight, Check, Clock, MapPin, MessageCircle, Route as RouteIcon } from "lucide-react";
import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { Link, useLoaderData } from "react-router";
import { CtaBanner } from "../components/sections";
import { CTAButtons } from "../components/shared";
import { getRoute } from "../data/routes";
import { buildWhatsAppLink } from "../lib/whatsapp";
import { Button } from "../components/ui/button";
import {
  BRAND_SUFFIX,
  faqJsonLd,
  FaqAccordion,
  JsonLd,
  metaDescriptors,
  SITE_URL,
} from "./seo";

const inr = (n: number) => `\u20B9${n.toLocaleString("en-IN")}`;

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
    description: `${route.title} cab with Kishore Car Travels — taxi service Khammam${distance ? `, ${distance}` : ""}${time}. Fares per vehicle, stops on the way and on-time pickup. Call or WhatsApp for the exact fare.`,
    path: `/routes/${route.slug}`,
  });
};

export default function RouteDetail() {
  const { route } = useLoaderData<typeof loader>();
  const startingFare = route.fares
    .map((fare) => fare.fare)
    .filter((fare): fare is number => typeof fare === "number")
    .sort((a, b) => a - b)[0];
  const fareMessage = `Hello Kishore Car Travels! I need a cab from ${route.from} to ${route.to}. Please share the fare details.`;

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
        offers: route.fares.map((fare) => ({
          "@type": "Offer",
          name: `${fare.vehicle} — ${route.title}`,
          price: fare.fare,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/routes/${route.slug}`,
        })),
        provider: {
          "@type": "LocalBusiness",
          name: "Kishore Car Travels",
          url: SITE_URL,
        },
      },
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
            loading="lazy"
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
            and a driver who knows the road. Fare confirmed on WhatsApp
            before you travel.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButtons message={fareMessage} size="lg" />
            <Button asChild size="lg" variant="secondary">
              <a
                href={buildWhatsAppLink(fareMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Get fare on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Distance / time / starting fare */}
        <section
          aria-label="Route summary"
          className="grid gap-4 py-10 sm:grid-cols-3 sm:py-12"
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
          <div className="rounded-2xl bg-cream p-6 text-center">
            <Check className="mx-auto h-6 w-6 text-accent" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Starting fare
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-brand">
              {startingFare !== undefined ? inr(startingFare) : "Get Quote"}
            </p>
            <p className="mt-1 text-xs text-muted">One-way drop</p>
          </div>
        </section>

        <div className="grid gap-12 pb-4 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Fare table */}
          <section aria-labelledby="fares-heading">
            <h2
              id="fares-heading"
              className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
            >
              Fares by vehicle
            </h2>
            <div className="road-divider mt-4" aria-hidden="true" />
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-base">
                <thead>
                  <tr className="bg-brand text-white">
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Vehicle
                    </th>
                    <th scope="col" className="px-5 py-3 text-right font-semibold">
                      One-way fare
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {route.fares.map((fare) => (
                    <tr key={fare.vehicle} className="border-t border-slate-200">
                      <td className="px-5 py-4 font-medium">{fare.vehicle}</td>
                      <td className="px-5 py-4 text-right font-bold text-brand">
                        {fare.fare !== undefined ? inr(fare.fare) : "Call for best price"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Fares are starting estimates for a one-way drop — tolls, parking
              and driver bata (on multi-day trips) are extra at actuals.
              Message us on WhatsApp with your date for the exact fare.
            </p>
            <div className="mt-5">
              <Button asChild variant="orange" size="lg">
                <a
                  href={buildWhatsAppLink(fareMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Get fare on WhatsApp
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

        <section className="pb-16 sm:pb-20">
          <div className="rounded-3xl bg-brand px-6 py-10 text-center shadow-lg sm:px-12">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Book your {route.from} to {route.to} cab
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              One message is all it takes — we will confirm the car, the
              pickup time and the full fare.
            </p>
            <div className="mt-6 flex flex-wrap justify-center">
              <CTAButtons message={fareMessage} size="lg" />
            </div>
          </div>
        </section>
      </div>
      <CtaBanner />
    </main>
  );
}
