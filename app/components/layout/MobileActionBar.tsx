import { MessageCircle, Phone } from "lucide-react";

import { site } from "~/data/site";
import { buildWhatsAppLink, callLink } from "~/lib/whatsapp";

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex md:hidden">
      <a
        href={callLink(site.primaryPhone)}
        aria-label={`Call ${site.primaryPhone}`}
        className="flex h-14 flex-1 items-center justify-center gap-2 bg-[#FD5403] text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      >
        <Phone className="h-5 w-5" aria-hidden />
        Call
      </a>
      <a
        href={buildWhatsAppLink("Hello Kishore Car Travels, I need a car.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 flex-1 items-center justify-center gap-2 bg-[#0D3B95] text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
        WhatsApp
      </a>
    </div>
  );
}
