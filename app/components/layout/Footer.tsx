import { Clock, Heart, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";

import { navLinks, site } from "~/data/site";
import { routes } from "~/data/routes";
import { services } from "~/data/services";
import { callLink } from "~/lib/whatsapp";

/** Brand icons (lucide-react no longer ships brand icons). */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#082A6B] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Link to="/" aria-label="Kishore Car Travels — home">
            <img
              src="/brand/logo-full-white.svg"
              alt="Kishore Car Travels"
              width={260}
              height={90}
              className="h-auto w-56"
              loading="lazy"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
            Trusted car travels from Khammam — local taxis, outstation
            trips, airport drops and temple tours. Safe rides, fair
            prices, anytime.
          </p>
          <div className="mt-4 flex items-center gap-3">
            {site.instagram ? (
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Kishore Car Travels on Instagram"
                className="rounded-full bg-white/10 p-2.5 transition-colors hover:bg-[#FD5403] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            ) : null}
            {site.facebook ? (
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Kishore Car Travels on Facebook"
                className="rounded-full bg-white/10 p-2.5 transition-colors hover:bg-[#FD5403] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            ) : null}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-display text-base font-extrabold">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="font-display text-base font-extrabold">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-base font-extrabold">
            Popular Routes
          </h2>
          <ul className="mt-4 space-y-2.5">
            {routes.slice(0, 5).map((route) => (
              <li key={route.slug}>
                <Link
                  to={`/routes/${route.slug}`}
                  className="text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
                >
                  {route.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="font-display text-base font-extrabold">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {site.phones.map((phone) => (
              <li key={phone} className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A33]" aria-hidden />
                <a
                  href={callLink(phone)}
                  className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
                >
                  {phone}
                </a>
              </li>
            ))}
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A33]" aria-hidden />
              <a
                href={`mailto:${site.email}`}
                className="break-all hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
              >
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A33]" aria-hidden />
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
              >
                {site.address}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A33]" aria-hidden />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm text-white/70 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            Available 24/7
          </span>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="px-4 py-3 text-center text-xs text-white/50">
          Destination photos via{" "}
          <a
            href="https://github.com/varuntejreddy03/kishore-car-travels/blob/main/IMAGE-CREDITS.md"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-white/80"
          >
            Wikimedia Commons contributors (CC BY / CC BY-SA) and Pexels
          </a>
          . Full credits in IMAGE-CREDITS.md.
        </p>
      </div>

      {/* Builder credit */}
      <div className="border-t border-white/15">
        <p className="flex items-center justify-center gap-1.5 px-4 py-4 text-sm text-white/70">
          Made with
          <Heart
            className="h-4 w-4 fill-red-500 text-red-500"
            aria-hidden
          />
          <span className="sr-only">love</span>
          by
          <a
            href="https://www.staffarc.in/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-orange-400 transition-colors hover:text-orange-300 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
          >
            <img
              src="https://www.staffarc.in/images/Staffarc-logo.png"
              alt=""
              aria-hidden
              loading="lazy"
              className="h-9 w-auto"
            />
            StaffArc
          </a>
        </p>
      </div>
    </footer>
  );
}
