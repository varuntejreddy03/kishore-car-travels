import { CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { packages } from "../../data/packages";
import { routes } from "../../data/routes";
import { QuickEnquiry } from "./QuickEnquiry";

const TRUST_CHIPS = [
  "Experienced Drivers",
  "Clean AC Cars",
  "No Hidden Charges",
  "On-time Pickup",
];

export function Hero() {
  const reduce = useReducedMotion() ?? false;
  // Wide highway imagery comes from the route/package data (verified
  // Unsplash placeholders) — the first route image is the hero.
  const heroImage = routes[0]?.image || packages[0]?.image || "";

  return (
    <section className="relative overflow-hidden bg-brand-deep">
      <div className="absolute inset-0" aria-hidden="true">
        {heroImage ? (
          <img
            src={heroImage}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/85 via-brand/65 to-brand-deep/90" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-20 lg:pt-36">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Safe Rides. Fair Prices. Anytime.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Trusted car travels from Khammam — local, outstation, airport
            &amp; temple trips.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {TRUST_CHIPS.map((chip) => (
              <li
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 text-accent-light"
                  aria-hidden="true"
                />
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        >
          <QuickEnquiry />
        </motion.div>
      </div>
    </section>
  );
}
