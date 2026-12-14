import { site } from "../data/site";

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function callLink(phone: string): string {
  return `tel:${phone.replace(/\s+/g, "")}`;
}

export const waLink = buildWhatsAppLink(
  "Hello Kishore Car Travels, I need a car. Please share the booking details.",
);
