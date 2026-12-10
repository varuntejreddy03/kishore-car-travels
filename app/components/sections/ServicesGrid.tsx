import { services } from "../../data/services";
import { SectionHeading } from "../shared/SectionHeading";
import { ServiceCard } from "../shared/ServiceCard";

export function ServicesGrid() {
  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow="What we do"
          title="Car travels for every kind of trip"
          sub="From a quick ride across Khammam to a week-long pilgrimage — one call covers it all."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
    </>
  );
}
