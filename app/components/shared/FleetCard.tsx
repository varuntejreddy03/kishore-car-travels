import { Check, Luggage, MessageCircle, Phone, Snowflake, Users } from "lucide-react";
import type { Vehicle } from "../../data/fleet";
import { site } from "../../data/site";
import { buildWhatsAppLink, callLink } from "../../lib/whatsapp";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

const inr = (n: number) => `\u20B9${n.toLocaleString("en-IN")}`;

export function FleetCard({ vehicle }: { vehicle: Vehicle }) {
  const message = `Hello Kishore Car Travels, I need the ${vehicle.name} for a trip. Please share the fare details.`;

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand/5">
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          width={800}
          height={600}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        {vehicle.ac ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand shadow-sm">
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            AC
          </span>
        ) : null}
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="font-display text-xl text-brand">
          {vehicle.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-accent" aria-hidden="true" />
            {vehicle.seats} seats
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Luggage className="h-4 w-4 text-accent" aria-hidden="true" />
            {vehicle.bags} bags
          </span>
        </div>

        <p className="text-sm leading-relaxed">
          <span className="font-semibold text-ink">Best for: </span>
          <span className="text-muted">{vehicle.bestFor}</span>
        </p>

        {vehicle.features.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {vehicle.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="inline-flex items-center gap-1 rounded-full bg-brand/5 px-2.5 py-1 text-xs font-medium text-brand"
              >
                <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        ) : null}

        <p className="mt-auto pt-1 text-lg font-bold text-brand">
          {vehicle.startingPrice
            ? `Starting ${inr(vehicle.startingPrice)}`
            : "Call for best price"}
          {vehicle.perKm ? (
            <span className="ml-2 text-xs font-medium text-muted">
              ({inr(vehicle.perKm)}/km onwards)
            </span>
          ) : null}
        </p>
      </CardContent>

      <CardFooter className="flex gap-2">
        <Button asChild variant="outline" className="flex-1">
          <a href={callLink(site.primaryPhone)}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </a>
        </Button>
        <Button asChild variant="orange" className="flex-1">
          <a
            href={buildWhatsAppLink(message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
