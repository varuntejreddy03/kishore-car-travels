import { MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router";
import { site } from "../data/site";
import { buildWhatsAppLink, callLink } from "../lib/whatsapp";
import { Button } from "../components/ui/button";
import { makeMeta } from "./seo";

export const meta = makeMeta({
  title: "Page Not Found",
  description:
    "The page you are looking for does not exist on Kishore Car Travels. Head back home or call us — we are available 24/7 for car bookings in Khammam.",
  path: "/404",
  noindex: true,
});

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:py-24">
      <div className="road-divider max-w-24" aria-hidden="true" />
      <p className="mt-8 font-display text-7xl font-extrabold leading-none text-brand sm:text-8xl">
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-extrabold text-ink sm:text-3xl">
        This road doesn&rsquo;t exist.
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
        The page you are looking for has moved, or the link you followed
        took a wrong turn. Don&rsquo;t worry — the way back is simple, and
        if you need a car, we are one call away.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild size="lg" variant="orange">
          <a href={callLink(site.primaryPhone)}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {site.primaryPhone}
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a
            href={buildWhatsAppLink(
              "Hello Kishore Car Travels, I need a car. Please share the booking details.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        </Button>
        <Button asChild size="lg" variant="blue">
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </main>
  );
}
