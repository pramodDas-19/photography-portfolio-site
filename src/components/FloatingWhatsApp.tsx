"use client";

import { siteConfig } from "@/config/site";

export function FloatingWhatsApp() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aarav Mehra Atelier on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_28px_rgba(37,211,102,0.38)] transition-all duration-300 hover:scale-110 hover:bg-[#20BD5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-7 w-7"
      >
        <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.588 4.456 1.704 6.396L3.1 29l6.758-1.772A12.74 12.74 0 0 0 16.002 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.436a10.6 10.6 0 0 1-5.41-1.482l-.388-.23-4.01 1.052 1.07-3.908-.252-.402a10.586 10.586 0 0 1-1.624-5.666c0-5.868 4.772-10.64 10.64-10.64 5.868 0 10.64 4.772 10.64 10.64 0 5.868-4.772 10.636-10.666 10.636zm5.836-7.968c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.722.16-.214.32-.828 1.04-1.016 1.254-.188.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.188-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.738-.988-2.38-.26-.624-.524-.54-.722-.55h-.614c-.214 0-.56.08-.854.4-.294.32-1.122 1.096-1.122 2.672 0 1.576 1.148 3.098 1.308 3.312.16.214 2.258 3.448 5.47 4.834.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.614-.092 1.894-.774 2.16-1.522.266-.748.266-1.388.188-1.522-.08-.134-.294-.214-.614-.374z" />
      </svg>
    </a>
  );
}
