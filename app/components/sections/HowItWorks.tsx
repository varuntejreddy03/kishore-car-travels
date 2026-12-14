import {
  BadgeCheck,
  CarFront,
  PhoneCall,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "../shared/SectionHeading";

type Step = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const STEPS: Step[] = [
  {
    icon: PhoneCall,
    title: "Call or WhatsApp",
    text: "Tell us where you're going and when — a quick call or message is all it takes to start.",
  },
  {
    icon: BadgeCheck,
    title: "Confirm your car",
    text: "We suggest the right car for your group and confirm your booking in writing before you travel.",
  },
  {
    icon: CarFront,
    title: "Enjoy your ride",
    text: "Your driver arrives on time in a clean AC car. Sit back — the road is our job now.",
  },
];

export function HowItWorks() {
  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="How it works"
            title="Booked in three easy steps"
            sub="No app to download, no account to create — just a conversation and a confirmed car."
          />
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-accent/40 lg:block"
            />
            <ol className="relative grid gap-6 lg:grid-cols-3">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className="rounded-2xl bg-white p-8 text-center shadow-sm"
                  >
                    <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent text-white shadow-md">
                      <Icon className="h-8 w-8" aria-hidden="true" />
                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white ring-4 ring-white">
                        {index + 1}
                      </span>
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-brand">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
