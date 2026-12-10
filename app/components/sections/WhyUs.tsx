import {
  BadgeIndianRupee,
  Clock,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { site } from "../../data/site";
import { CTAButtons } from "../shared/CTAButtons";
import { SectionHeading } from "../shared/SectionHeading";

type WhyPoint = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const POINTS: WhyPoint[] = [
  {
    icon: MapPin,
    title: "Local Khammam drivers",
    text: "Our drivers live here and know every route, shortcut and temple town around Khammam — no wrong turns, no wasted time.",
  },
  {
    icon: Wrench,
    title: "Well-maintained vehicles",
    text: "Cars are cleaned, serviced and checked before every trip, so you travel in a vehicle we'd happily put our own family in.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent fares",
    text: "The fare you agree before the trip is the fare you pay. Tolls, parking and driver charges are explained upfront.",
  },
  {
    icon: Clock,
    title: "Punctual, every time",
    text: "We reach your door before the agreed time — especially for early-morning airport runs and temple departures.",
  },
  {
    icon: HeartHandshake,
    title: "Safe for families",
    text: "Families and women travelling alone can ride with confidence: verified drivers, live location sharing on request, and a team that answers the phone.",
  },
  {
    icon: SlidersHorizontal,
    title: "Trips built around you",
    text: "Need extra stops, a night halt or a custom temple circuit? Tell us your plan and we'll shape the trip around it.",
  },
];

export function WhyUs() {
  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="rounded-3xl bg-brand p-8 sm:p-10 lg:sticky lg:top-24">
            <SectionHeading
              align="left"
              tone="dark"
              eyebrow="Why choose us"
              title="A local team you can rely on"
              sub="We're not a call centre — we're your neighbours in Khammam, and every trip carries our name with it."
            />
            <CTAButtons className="mt-8" />
            <p className="mt-4 text-sm text-white/70">
              {site.hours} — call or WhatsApp anytime.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <article
                  key={point.title}
                  className="rounded-2xl border border-brand/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {point.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
