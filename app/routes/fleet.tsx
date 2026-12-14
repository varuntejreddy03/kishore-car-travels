import { CtaBanner, FleetSection } from "../components/sections";
import { makeMeta, PageHeader, breadcrumbJsonLd, JsonLd } from "./seo";

export const meta = makeMeta({
  title: "Cars for Hire in Khammam – Sedan, Ertiga, Innova & Tempo",
  description:
    "Clean AC cars for hire in Khammam: Sedan, SUV (Ertiga), Innova / Innova Crysta and 12-seater Tempo Traveller. Seats and luggage space for every group — call or WhatsApp to book.",
  path: "/fleet",
});

export default function Fleet() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Fleet", path: "/fleet" },
          ]),
        }}
      />
      <PageHeader
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Fleet", path: "/fleet" }]}
        eyebrow="Our fleet"
        title="Our Fleet"
        sub="Well-maintained, air-conditioned cars with experienced drivers. Filter by seats to find the right car for your group — then call or WhatsApp to book."
      />
      <FleetSection />
      <CtaBanner />
    </main>
  );
}
