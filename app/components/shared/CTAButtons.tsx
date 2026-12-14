import { MessageCircle, Phone } from "lucide-react";
import { site } from "../../data/site";
import { buildWhatsAppLink, callLink } from "../../lib/whatsapp";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";

type CTAButtonsProps = {
  /** Pre-filled WhatsApp message. Defaults to a generic enquiry. */
  message?: string;
  size?: "sm" | "default" | "lg";
  className?: string;
};

const DEFAULT_MESSAGE =
  "Hello Kishore Car Travels! I need a car. Please share the booking details.";

/** Side-by-side Call + WhatsApp buttons — the site's one clear next step. */
export function CTAButtons({
  message,
  size = "default",
  className,
}: CTAButtonsProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <Button asChild size={size} variant="outline">
        <a href={callLink(site.primaryPhone)}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {site.primaryPhone}
        </a>
      </Button>
      <Button asChild size={size} variant="orange">
        <a
          href={buildWhatsAppLink(message ?? DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Us
        </a>
      </Button>
    </div>
  );
}
