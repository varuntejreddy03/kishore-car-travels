import { HeartHandshake, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { CtaBanner, WhyUs } from "../components/sections";
import { CTAButtons } from "../components/shared";
import { JsonLd, localBusinessJsonLd, makeMeta, PageHeader, breadcrumbJsonLd } from "./seo";

export const meta = makeMeta({
  title: "About Us – Local Taxi Service in Khammam",
  description:
    "Kishore Car Travels is a local, family-run taxi service in Khammam, Telangana — drivers who know every route, clean AC cars for local, outstation, airport and temple trips.",
  path: "/about",
});

const VALUES = [
  {
    icon: MapPin,
    title: "Local, through and through",
    text: "We live in Khammam and drive these roads every day — the shortcuts, the temple towns, the best halts. That local knowledge is what you are really hiring.",
  },
  {
    icon: ShieldCheck,
    title: "Safe for every family",
    text: "Experienced, verified drivers, well-maintained cars and a phone number that is always answered. Families and women travellers book with us again and again.",
  },
  {
    icon: Sparkles,
    title: "Clean cars, every time",
    text: "Every car is checked and cleaned before a trip. If a car is not up to standard, it does not go out — simple as that.",
  },
  {
    icon: HeartHandshake,
    title: "Clear and dependable",
    text: "Your booking is confirmed on WhatsApp before the trip, in writing. No confusion at 3 in the morning, no last-minute surprises.",
  },
];

export default function About() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        }}
      />
      <JsonLd data={localBusinessJsonLd()} />
      <PageHeader
        breadcrumb={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]}
        eyebrow="About us"
        title="A Khammam family business, built on good drives"
        sub="Kishore Car Travels started with one car, one driver and a simple idea: people in Khammam should be able to hire a clean car without any fuss."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-brand sm:text-3xl">
                Our story
              </h2>
              <div className="road-divider mt-4" aria-hidden="true" />
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                We are a local, family-run car travels from Mamillagudem,
                Khammam. What began as a single car doing airport drops and
                temple trips has grown — trip by trip, family by family —
                into a small fleet of Sedans, SUVs, Innovas and a Tempo
                Traveller, serving Khammam and the towns around it.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Our drivers are from here. They know every route out of
                Khammam — the Hyderabad highway via Suryapet, the Godavari
                road to Bhadrachalam, the ghats to Srisailam — and they know
                where to stop for good food, where to park near a temple,
                and how to keep a long drive comfortable for children and
                elderly passengers.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                We do not try to be the biggest travels in Telangana. We
                try to be the one Khammam families call first — because the
                car arrived on time, the booking was exactly as confirmed, and the
                driver treated them like family.
              </p>
            </div>
            <div className="rounded-3xl bg-brand px-8 py-10 text-white shadow-lg">
              <p className="font-display text-2xl font-extrabold leading-snug">
                &ldquo;Safe rides. Comfortable cars. Anytime.&rdquo;
              </p>
              <p className="mt-4 leading-relaxed text-white/85">
                That is the promise on every trip — local, outstation,
                airport or temple. Day or night, one call is all it takes.
              </p>
              <div className="mt-6">
                <CTAButtons size="lg" />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="values-heading" className="pb-12 sm:pb-16">
          <h2
            id="values-heading"
            className="font-display text-2xl font-extrabold text-brand sm:text-3xl"
          >
            What we stand for
          </h2>
          <div className="road-divider mt-4" aria-hidden="true" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {VALUES.map((value) => (
              <article key={value.title} className="rounded-2xl bg-cream p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <value.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-brand">
                  {value.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <WhyUs />
      <CtaBanner />
    </main>
  );
}
