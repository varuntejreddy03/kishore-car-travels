import type { MetaFunction } from "react-router";
import {
  CtaBanner,
  FaqSection,
  FleetSection,
  Hero,
  HowItWorks,
  PackagesSection,
  RoutesSection,
  ServicesGrid,
  Testimonials,
  WhyUs,
} from "../components/sections";
import { faqs } from "../data/site";
import {
  faqJsonLd,
  JsonLd,
  localBusinessJsonLd,
  metaDescriptors,
  webSiteJsonLd,
} from "./seo";

const TITLE = "Car Travels in Khammam – Taxi & Car Rental | Kishore Car Travels";
const DESCRIPTION =
  "Trusted car travels in Khammam — taxi service Khammam for local trips, outstation cabs, Khammam to Hyderabad airport cab and temple tours. Safe rides. Comfortable cars. Anytime.";

export const meta: MetaFunction = () =>
  metaDescriptors({ title: TITLE, description: DESCRIPTION, path: "/" });

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [localBusinessJsonLd(), webSiteJsonLd(), faqJsonLd(faqs)],
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      <Hero />
      <ServicesGrid />
      <FleetSection />
      <RoutesSection />
      <PackagesSection />
      <WhyUs />
      <HowItWorks />
      <Testimonials />
      <FaqSection />
      <CtaBanner />
    </main>
  );
}
