import { MessageCircle } from "lucide-react";

import { buildWhatsAppLink } from "~/lib/whatsapp";

export default function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppLink("Hello Kishore Car Travels, I need a car.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5403] focus-visible:ring-offset-2 md:bottom-6 md:right-6 motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-50 animate-ping motion-reduce:animate-none"
      />
      <MessageCircle className="relative h-7 w-7" aria-hidden />
    </a>
  );
}
