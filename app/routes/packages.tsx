import { CtaBanner } from "../components/sections";
import { PackageCard, SectionHeading } from "../components/shared";
import { packages } from "../data/packages";
import { makeMeta, PageHeader, breadcrumbJsonLd, JsonLd } from "./seo";

export const meta = makeMeta({
  title: "Temple Tour Packages from Khammam",
  description:
    "Temple & tour packages from Khammam: Bhadrachalam Sri Rama Temple, Papikondalu, Kinnerasani, Vijayawada Kanaka Durga, Tirupati, Srisailam and Yadagirigutta — with itinerary and inclusions. Enquire on WhatsApp to book.",
  path: "/packages",
});

export default function PackagesIndex() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Packages", path: "/packages" },
          ]),
        }}
      />
      <PageHeader
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Packages", path: "/packages" }]}
        eyebrow="Temple & tour packages"
        title="Tour Packages from Khammam"
        sub="Ready-made trips for families — temple darshan, river boat rides and hill getaways. Every package includes a clean AC car, an experienced driver and doorstep pickup in Khammam."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="Packages"
          title="Pick a trip, we'll handle the drive"
          sub="Each package page shows the day-by-day plan, what is included and what is not — so you know exactly how your trip will run."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          Want a custom trip — two temples in one weekend, or a longer
          outstation plan? Tell us on WhatsApp and we will plan it for you.
        </p>
      </section>
      <CtaBanner />
    </main>
  );
}
