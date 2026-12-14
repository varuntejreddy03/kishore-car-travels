import { CtaBanner } from "../components/sections";
import { SectionHeading, ServiceCard } from "../components/shared";
import { services } from "../data/services";
import { makeMeta, PageHeader, breadcrumbJsonLd, JsonLd } from "./seo";

export const meta = makeMeta({
  title: "Taxi & Car Rental Services in Khammam",
  description:
    "Car travels in Khammam: local taxi, outstation cabs, Khammam to Hyderabad airport cab, temple & pilgrimage trips, wedding cars, corporate travel and Tempo Traveller hire. Call or WhatsApp to book.",
  path: "/services",
});

export default function Services() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        }}
      />
      <PageHeader
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]}
        eyebrow="What we do"
        title="Our Services"
        sub="One call covers it all — local taxi in Khammam, outstation trips, airport transfers, temple tours and group travel. Every service comes with a clean AC car and an experienced local driver."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="Services"
          title="Choose how you want to travel"
          sub="Pick the service that fits your trip — or just tell us your plan on WhatsApp and we'll suggest the right option for your trip."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
