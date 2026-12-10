import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "../../data/site";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { SectionHeading } from "../shared/SectionHeading";

// TODO: replace these placeholder reviews with real Google reviews.
// The cards below read from site.testimonials so the swap is data-only.
export function Testimonials() {
  const reduce = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = testimonials.length;

  useEffect(() => {
    if (paused || reduce || total <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, reduce, total]);

  if (total === 0) return null;

  const current = testimonials[index];
  const goTo = (next: number) => setIndex(((next % total) + total) % total);

  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <SectionHeading
          eyebrow="What travellers say"
          title="Families across Khammam ride with us"
          sub="A few words from recent trips — airport runs, temple journeys and family outstations."
        />

        <div className="relative mx-auto mt-10 max-w-3xl">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="px-6 py-10 text-center sm:px-12">
              <div
                className="flex justify-center gap-1"
                role="img"
                aria-label={`Rated ${current.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, star) => (
                  <Star
                    key={star}
                    className={cn(
                      "h-5 w-5",
                      star < current.rating
                        ? "fill-accent text-accent"
                        : "fill-muted/20 text-muted/30",
                    )}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">
                &ldquo;{current.text}&rdquo;
              </blockquote>
              <p className="mt-6 font-display text-base font-bold text-brand">
                {current.name}
              </p>
              <p className="mt-1 text-sm text-muted">{current.trip}</p>
            </CardContent>
          </Card>

          <div className="mt-6 flex items-center justify-center gap-4">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => goTo(index - 1)}
              aria-label="Previous review"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((item, dot) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => goTo(dot)}
                  aria-label={`Go to review ${dot + 1}`}
                  aria-current={dot === index}
                  className={cn(
                    "h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    dot === index
                      ? "w-7 bg-accent"
                      : "w-2.5 bg-brand/20 hover:bg-brand/40",
                  )}
                />
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => goTo(index + 1)}
              aria-label="Next review"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
