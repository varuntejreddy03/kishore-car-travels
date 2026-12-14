import { Menu, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import { navLinks, site } from "~/data/site";
import { buildWhatsAppLink, callLink } from "~/lib/whatsapp";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <header
      className={cn(
        // Always solid deep blue: the sticky header sits in normal flow
        // above the hero, so a transparent state would show the white
        // page background behind the white logo/icons.
        "sticky top-0 z-40 border-b-2 border-[#FD5403] bg-[#082A6B] transition-shadow motion-reduce:transition-none",
        scrolled ? "shadow-lg shadow-black/25" : "shadow-md shadow-black/15",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 md:h-[72px]">
        <Link
          to="/"
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]"
          aria-label="Kishore Car Travels — home"
        >
          <img
            src="/brand/logo-horizontal-white.svg"
            alt="Kishore Car Travels"
            width={220}
            height={48}
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "relative rounded-lg px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]",
                isActive(link.to) &&
                  "bg-white/10 after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-[#FD5403]",
              )}
              aria-current={isActive(link.to) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Compact call button for small phones */}
          <Button
            asChild
            size="icon"
            className="h-11 w-11 rounded-full sm:hidden"
          >
            <a
              href={callLink(site.primaryPhone)}
              aria-label={`Call ${site.primaryPhone}`}
            >
              <Phone className="h-5 w-5" aria-hidden />
            </a>
          </Button>

          <Button
            asChild
            className="hidden h-11 sm:inline-flex"
          >
            <a
              href={callLink(site.primaryPhone)}
              aria-label={`Call ${site.primaryPhone}`}
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call Now
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 rounded-xl border border-white/30 text-white hover:bg-white/10 hover:text-white lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
              >
                <Menu className="h-6 w-6" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[85vw] max-w-sm flex-col">
              <SheetHeader className="text-left">
                <SheetTitle>
                  <img
                    src="/brand/logo-horizontal.svg"
                    alt="Kishore Car Travels"
                    width={200}
                    height={44}
                    className="h-10 w-auto"
                  />
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile navigation"
                className="mt-6 flex flex-col gap-1"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center rounded-lg border-l-4 border-transparent px-3 py-3 text-base font-semibold text-[#0D3B95] transition-colors hover:bg-[#F7F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]",
                      isActive(link.to) &&
                        "border-[#FD5403] bg-[#0D3B95]/5",
                    )}
                    aria-current={isActive(link.to) ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-6">
                <Button asChild className="h-12 text-base">
                  <a href={callLink(site.primaryPhone)}>
                    <Phone className="h-4 w-4" aria-hidden />
                    Call {site.primaryPhone}
                  </a>
                </Button>
                <Button asChild variant="blue" className="h-12 text-base">
                  <a
                    href={buildWhatsAppLink(
                      "Hello Kishore Car Travels, I need a car.",
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
