import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-[#0F4C81] text-sky-50">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:items-center sm:gap-10 sm:text-left">
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Image
              src="/images/logo-surya.webp"
              alt="Logo Surya Ambulance"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full bg-white p-0.5 object-contain"
            />
            <div>
              <p className="text-sm font-extrabold tracking-tight text-white sm:text-[15px]">
                SURYA AMBULANCE
              </p>
              <p className="text-[11px] text-sky-200 sm:text-xs">
                Medical Service &amp; Transport
              </p>
            </div>
          </Link>

          {/* Contact: symmetrical pills + centered location on mobile, clean vertical list on desktop */}
          <ul className="flex flex-wrap items-center justify-center gap-2 text-[11.5px] text-sky-100/95 sm:flex-col sm:items-start sm:gap-1.5 sm:text-[13px]">
            <li>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-semibold text-white transition-colors hover:bg-white/15 sm:gap-2 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:hover:bg-transparent sm:hover:opacity-85"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 shrink-0 text-sky-200"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sky-50 transition-colors hover:bg-white/15 hover:text-white sm:gap-2 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:hover:bg-transparent"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-sky-200"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.email}</span>
              </a>
            </li>
            <li className="flex basis-full items-center justify-center gap-1.5 pt-1 text-sky-200/90 sm:basis-auto sm:justify-start sm:gap-2 sm:pt-0 sm:text-sky-100/90">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-sky-200"
                aria-hidden="true"
              />
              <span>Banyumanik, Semarang, Jawa Tengah</span>
            </li>
          </ul>
        </div>

        <div className="mt-5 border-t border-white/15 pt-4 text-center text-[11px] text-sky-200/90 sm:mt-6 sm:text-xs">
          <p>&copy; 2026 {siteConfig.name}</p>
        </div>
      </div>
    </footer>
  );
}
