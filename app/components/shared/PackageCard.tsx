import { Check, Clock, MessageCircle } from "lucide-react";
import type { TripPackage } from "../../data/packages";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

const inr = (n: number) => `\u20B9${n.toLocaleString("en-IN")}`;

export function PackageCard({ pkg }: { pkg: TripPackage }) {
  const message = `Hello Kishore Car Travels! I would like to enquire about the ${pkg.title} (${pkg.duration}). Please share the details and fare.`;

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-brand/5">
        <img
          src={pkg.image}
          alt={pkg.imageAlt}
          width={800}
          height={500}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand-deep/90 px-3 py-1 text-xs font-semibold text-white">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {pkg.duration}
        </span>
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="font-display text-xl leading-snug text-brand">
          {pkg.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <ul className="space-y-1.5">
          {pkg.highlights.slice(0, 2).map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-sm leading-relaxed text-muted"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              {highlight}
            </li>
          ))}
        </ul>
        <p className="mt-auto pt-1 text-lg font-bold text-brand">
          {pkg.startingPrice
            ? `Starting ${inr(pkg.startingPrice)}`
            : "Get Quote"}
        </p>
      </CardContent>

      <CardFooter>
        <Button asChild variant="orange" className="w-full">
          <a
            href={buildWhatsAppLink(message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Enquire on WhatsApp
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
