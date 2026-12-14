import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { QuickEnquiry } from "../components/sections";
import { CTAButtons } from "../components/shared";
import { site } from "../data/site";
import { buildWhatsAppLink, callLink } from "../lib/whatsapp";
import {
  breadcrumbJsonLd,
  JsonLd,
  localBusinessJsonLd,
  makeMeta,
  PageHeader,
  SITE_URL,
} from "./seo";

export const meta = makeMeta({
  title: "Book a Taxi in Khammam – Call or WhatsApp",
  description:
    "Contact Kishore Car Travels in Khammam — call or WhatsApp for a car booking or custom trip plan. Office at Mamillagudem, Khammam, Telangana. Available 24/7.",
  path: "/contact",
});

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      localBusinessJsonLd(),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
      {
        "@type": "ContactPage",
        name: "Contact Kishore Car Travels",
        url: `${SITE_URL}/contact`,
        about: localBusinessJsonLd(),
      },
    ],
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      <PageHeader
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]}
        eyebrow="Get in touch"
        title="Contact Us"
        sub="Call, WhatsApp or send the enquiry form below — we usually reply within minutes, day or night. For the fastest booking, WhatsApp us your pickup, drop and date."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Contact cards + map */}
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={callLink(site.primaryPhone)}
                className="group rounded-2xl bg-cream p-5 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-accent"
              >
                <Phone className="h-6 w-6 text-accent" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted">
                  Call us
                </p>
                <p className="mt-1 font-display text-lg font-bold text-brand">
                  {site.primaryPhone}
                </p>
                <p className="text-sm text-muted">{site.phones[1]}</p>
              </a>
              <a
                href={buildWhatsAppLink(
                  "Hello Kishore Car Travels, I need a car. Please share the booking details.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-cream p-5 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-accent"
              >
                <MessageCircle className="h-6 w-6 text-accent" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted">
                  WhatsApp
                </p>
                <p className="mt-1 font-display text-lg font-bold text-brand">
                  {site.primaryPhone}
                </p>
                <p className="text-sm text-muted">Fastest way to book</p>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="group rounded-2xl bg-cream p-5 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-accent"
              >
                <Mail className="h-6 w-6 text-accent" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted">
                  Email
                </p>
                <p className="mt-1 break-all font-display text-base font-bold text-brand">
                  {site.email}
                </p>
              </a>
              <div className="rounded-2xl bg-cream p-5">
                <Clock className="h-6 w-6 text-accent" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted">
                  Hours
                </p>
                <p className="mt-1 font-display text-lg font-bold text-brand">
                  {site.hours}
                </p>
                <p className="text-sm text-muted">Cars available round the clock</p>
              </div>
            </div>

            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl bg-cream p-5 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-accent"
            >
              <MapPin className="h-6 w-6 text-accent" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted">
                Office address
              </p>
              <p className="mt-1 text-base leading-relaxed text-ink">
                {site.address}
              </p>
              <p className="mt-2 text-sm font-semibold text-accent">
                Open in Google Maps →
              </p>
            </a>

            <div className="overflow-hidden rounded-2xl shadow-sm">
              <iframe
                src={mapSrc}
                title="Map — Kishore Car Travels, Mamillagudem, Khammam"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>

            <CTAButtons size="lg" />
          </div>

          {/* Enquiry form */}
          <div>
            <QuickEnquiry />
          </div>
        </div>
      </div>
    </main>
  );
}
