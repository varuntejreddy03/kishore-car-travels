import { useState } from "react";
import { vehicles } from "../../data/fleet";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { FleetCard } from "../shared/FleetCard";
import { SectionHeading } from "../shared/SectionHeading";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "4 seater", value: "4" },
  { label: "7 seater", value: "7" },
  { label: "12 seater", value: "12" },
] as const;

export function FleetSection() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all"
      ? vehicles
      : vehicles.filter((vehicle) => String(vehicle.seats).includes(filter));

  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Our fleet"
            title="Clean, comfortable cars for every group size"
            sub="Well-maintained AC cars with experienced drivers. Pick by headcount — we'll help you choose if you're unsure."
          />

          <div
            className="mt-8 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter vehicles by seats"
          >
            {FILTERS.map((option) => (
              <Button
                key={option.value}
                type="button"
                size="sm"
                variant={filter === option.value ? "orange" : "outline"}
                onClick={() => setFilter(option.value)}
                aria-pressed={filter === option.value}
                className={cn(filter !== option.value && "bg-white")}
              >
                {option.label}
              </Button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((vehicle) => (
                <FleetCard key={vehicle.slug} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-center text-muted">
              No vehicles match that size right now — call us and we&apos;ll
              arrange one for your group.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
