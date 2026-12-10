import { CtaBanner, FleetSection } from "../components/sections";
import { makeMeta, PageHeader } from "./seo";

export const meta = makeMeta({
  title: "Our Fleet",
  description:
    "Clean AC cars for hire in Khammam: Sedan, SUV (Ertiga), Innova / Innova Crysta and 12-seater Tempo Traveller. Seats, luggage space and per-km fares — call or WhatsApp for the best price.",
  path: "/fleet",
});

export default function Fleet() {
  return (
    <main>
      <PageHeader
        eyebrow="Our fleet"
        title="Our Fleet"
        sub="Well-maintained, air-conditioned cars with experienced drivers. Filter by seats to find the right car for your group — then call or WhatsApp for the fare."
      />
      <FleetSection />
      <CtaBanner />
    </main>
  );
}
