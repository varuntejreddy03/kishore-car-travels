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
    const onScroll = () => setScrolled(window.scrollY >= 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = pathname === "/" && !scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors motion-reduce:transition-none",
        transparent
          ? "bg-transparent"
          : "bg-white shadow-md",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 md:h-[72px]">
        <Link to="/" className="shrink-0" aria-label="Kishore Car Travels — home">
          <img
            src={
              transparent
                ? "/brand/logo-horizontal-white.svg"
                : "/brand/logo-horizontal.svg"
            }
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
                "rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]",
                transparent
                  ? "text-white hover:bg-white/10"
                  : "text-[#0D3B95] hover:bg-[#0D3B95]/5",
                pathname === link.to &&
                  (transparent ? "bg-white/15" : "bg-[#0D3B95]/5"),
              )}
              aria-current={pathname === link.to ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden sm:inline-flex"
            aria-label={`Call ${site.primaryPhone}`}
          >
            <a href={callLink(site.primaryPhone)}>
              <Phone className="h-4 w-4" aria-hidden />
              Call Now
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "lg:hidden",
                  transparent
                    ? "text-white hover:bg-white/10 hover:text-white"
                    : "text-[#0D3B95]",
                )}
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col">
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
                      "rounded-lg px-3 py-2.5 text-base font-semibold text-[#0D3B95] hover:bg-[#F7F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403]",
                      pathname === link.to && "bg-[#0D3B95]/5",
                    )}
                    aria-current={pathname === link.to ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-6">
                <Button asChild>
                  <a href={callLink(site.primaryPhone)}>
                    <Phone className="h-4 w-4" aria-hidden />
                    Call {site.primaryPhone}
                  </a>
                </Button>
                <Button asChild variant="blue">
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
