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
  Stats,
  Testimonials,
  WhyUs,
} from "../components/sections";
import { faqs } from "../data/site";
import { faqJsonLd, JsonLd, localBusinessJsonLd, OG_IMAGE, SITE_URL } from "./seo";

const TITLE = "Kishore Car Travels – Car Rentals & Taxi Service in Khammam";
const DESCRIPTION =
  "Trusted car travels in Khammam — taxi service Khammam for local trips, outstation cabs, Khammam to Hyderabad airport cab and temple tours. Safe rides, fair prices, anytime.";

export const meta: MetaFunction = () => [
  { title: TITLE },
  { name: "description", content: DESCRIPTION },
  { property: "og:title", content: TITLE },
  { property: "og:description", content: DESCRIPTION },
  { property: "og:type", content: "website" },
  { property: "og:url", content: SITE_URL },
  { property: "og:image", content: OG_IMAGE },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: TITLE },
  { name: "twitter:description", content: DESCRIPTION },
  { name: "twitter:image", content: OG_IMAGE },
  { tagName: "link", rel: "canonical", href: SITE_URL },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [localBusinessJsonLd(), faqJsonLd(faqs)],
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      <Hero />
      <Stats />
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
