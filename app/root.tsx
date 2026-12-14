import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  type LinksFunction,
  type MetaFunction,
} from "react-router";

import "./app.css";
import Footer from "./components/layout/Footer";
import MobileActionBar from "./components/layout/MobileActionBar";
import Navbar from "./components/layout/Navbar";
import WhatsAppFab from "./components/layout/WhatsAppFab";
import { Toaster } from "./components/ui/sonner";
import { site } from "./data/site";
import { callLink } from "./lib/whatsapp";

export const meta: MetaFunction = () => [
  { title: "Kishore Car Travels – Car Rentals & Taxi Service in Khammam" },
  {
    name: "description",
    content:
      "Trusted car travels from Khammam — local taxi, outstation trips, airport pickup & drop and temple tours. Safe rides. Comfortable cars. Anytime. Call or WhatsApp to book.",
  },
  { name: "theme-color", content: "#0D3B95" },
  { property: "og:type", content: "website" },
  {
    property: "og:title",
    content: "Kishore Car Travels – Car Rentals & Taxi Service in Khammam",
  },
  {
    property: "og:description",
    content:
      "Trusted car travels from Khammam — local taxi, outstation trips, airport pickup & drop and temple tours. Safe rides. Comfortable cars. Anytime.",
  },
  { property: "og:site_name", content: "Kishore Car Travels" },
  { property: "og:locale", content: "en_IN" },
  {
    property: "og:image",
    content: "https://kishore-car-travels.vercel.app/og-image.png",
  },
  { name: "twitter:card", content: "summary_large_image" },
  {
    name: "twitter:image",
    content: "https://kishore-car-travels.vercel.app/og-image.png",
  },
];

export const links: LinksFunction = () => [
  { rel: "icon", href: "/favicon.ico", sizes: "any" },
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/manifest.webmanifest" },
  {
    rel: "preload",
    href: "/fonts/montserrat-latin-800-normal.woff2",
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFab />
        <MobileActionBar />
        {/* Spacer so the fixed mobile action bar never covers the footer. */}
        <div className="h-14 md:hidden" aria-hidden />
        <Toaster />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: unknown }) {
  let message = "Something went wrong";
  let details =
    "Sorry — something went wrong on this page. Please try again, or call us and we will help you book directly.";

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "Page not found" : "Something went wrong";
    details =
      error.status === 404
        ? "The page you are looking for does not exist. It may have moved — try one of the links below, or call us."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
  }

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="road-divider max-w-24" aria-hidden />
      <h1 className="mt-6 text-3xl text-[#0D3B95] sm:text-4xl">{message}</h1>
      <p className="mt-4 text-[#5B6472]">{details}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={callLink(site.primaryPhone)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FD5403] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#FF7A33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403] focus-visible:ring-offset-2"
        >
          Call {site.primaryPhone}
        </a>
        <a
          href="/"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0D3B95] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#082A6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403] focus-visible:ring-offset-2"
        >
          Back to home
        </a>
      </div>
    </main>
  );
}
