import { packages } from "../../data/packages";
import { PackageCard } from "../shared/PackageCard";
import { SectionHeading } from "../shared/SectionHeading";

export function PackagesSection() {
  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Temple & tour packages"
            title="Pilgrimages and getaways, planned for you"
            sub="Temple trips and weekend escapes from Khammam — car, driver and a plan that fits your pace."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
