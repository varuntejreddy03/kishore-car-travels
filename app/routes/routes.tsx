import { CtaBanner } from "../components/sections";
import { RouteCard, SectionHeading } from "../components/shared";
import { routes } from "../data/routes";
import { makeMeta, PageHeader } from "./seo";

export const meta = makeMeta({
  title: "Popular Routes from Khammam",
  description:
    "Popular cab routes from Khammam: Khammam to Hyderabad cab, Khammam to Hyderabad airport cab, Khammam to Vijayawada car rental, Khammam to Bhadrachalam taxi, Warangal, Suryapet and Kothagudem — with distance, travel time and starting fares.",
  path: "/routes",
});

export default function RoutesIndex() {
  return (
    <main>
      <PageHeader
        eyebrow="Where we go"
        title="Popular Routes from Khammam"
        sub="The routes Khammam families book most — one-way drops and round trips, with the distance, approximate travel time and starting fare for each. Message us on WhatsApp for the exact fare for your date."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="Routes"
          title="Pick your destination"
          sub="Every route page shows the fare per vehicle, the stops on the way and answers to the questions people ask most."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((route) => (
            <RouteCard key={route.slug} route={route} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          Going somewhere else? We run outstation cabs from Khammam to
          anywhere in Telangana and Andhra Pradesh — just ask on WhatsApp.
        </p>
      </section>
      <CtaBanner />
    </main>
  );
}
