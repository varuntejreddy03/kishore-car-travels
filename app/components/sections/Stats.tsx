import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { stats } from "../../data/site";

type Stat = (typeof stats)[number];

function numericValue(value: Stat["value"]): number {
  if (typeof value === "number") return value;
  const parsed = Number(String(value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function useCountUp(target: number, start: boolean, reduce: boolean) {
  const [value, setValue] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!start || reduce) {
      setValue(target);
      return;
    }
    let raf = 0;
    const startedAt = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, reduce]);

  return value;
}

function StatItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const reduce = useReducedMotion() ?? false;
  const target = numericValue(stat.value);
  const value = useCountUp(target, inView, reduce);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">
        {value.toLocaleString("en-IN")}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-white/80">{stat.label}</p>
    </div>
  );
}

// TODO: confirm with client — the numbers in site.stats are placeholders
// until real figures (happy customers, trips completed, years of service,
// cities covered) are supplied.
export function Stats() {
  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="bg-brand py-12 sm:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </section>
    </>
  );
}
