import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Link } from "react-router";
import type { RouteItem } from "../../data/routes";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

const inr = (n: number) => `\u20B9${n.toLocaleString("en-IN")}`;

export function RouteCard({ route }: { route: RouteItem }) {
  const definedFares = route.fares
    .map((fare) => fare.fare)
    .filter((fare): fare is number => typeof fare === "number")
    .sort((a, b) => a - b);
  const startingFare = definedFares[0];

  return (
    <Card className="group flex h-full flex-col rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader className="pb-2">
        <p className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-muted">
          <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
          {route.from}
          <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
          {route.to}
        </p>
        <CardTitle className="font-display text-xl leading-snug text-brand">
          {route.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-2">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <span>
            {route.distanceKm ? `${route.distanceKm} km` : "Ask for distance"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
            {route.timeHrs ?? "Ask for travel time"}
          </span>
        </p>
        <p className="mt-auto pt-1 text-lg font-bold text-brand">
          {startingFare !== undefined
            ? `Starting ${inr(startingFare)}`
            : "Get Quote"}
        </p>
      </CardContent>

      <CardFooter>
        <Link
          to={`/routes/${route.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          View route &amp; fares
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </CardFooter>
    </Card>
  );
}
