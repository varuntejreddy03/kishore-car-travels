import { routes } from "../../data/routes";
import { RouteCard } from "../shared/RouteCard";
import { SectionHeading } from "../shared/SectionHeading";

export function RoutesSection() {
  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow="Popular routes"
          title="Popular routes from Khammam"
          sub="The trips Khammam families take most — distance, travel time and a starting fare at a glance."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((route) => (
            <RouteCard key={route.slug} route={route} />
          ))}
        </div>
      </section>
    </>
  );
}
