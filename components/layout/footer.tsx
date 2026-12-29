import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-[#0F4C81] text-sky-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start lg:gap-10">
          {/* Brand */}
          <div className="space-y-3 md:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Image
                src="/images/logo-surya.webp"
                alt="Logo Surya Ambulance"
                width={42}
                height={42}
                className="h-10 w-10 shrink-0 rounded-full bg-white p-0.5 object-contain"
              />
              <div>
                <p className="text-base font-extrabold tracking-tight text-white">
                  SURYA AMBULANCE
                </p>
                <p className="text-xs text-sky-200">
                  Medical Service &amp; Transport
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-sky-100/90">
              Layanan transportasi medis darurat, antar jemput pasien, rujukan
              antar kota, hingga kedukaan ke seluruh Indonesia.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h2 className="text-sm font-bold text-white">Navigasi</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex py-0.5 text-sky-100/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-0 md:col-span-5">
            <h2 className="text-sm font-bold text-white">Kontak</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-sky-100/90">
              <li>
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-85"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-sky-200"
                    aria-hidden="true"
                  />
                  <span className="font-semibold">
                    {siteConfig.contact.whatsappDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-sky-200"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-200"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {siteConfig.contact.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-5 text-center text-xs text-sky-200">
          <p>&copy; 2026 {siteConfig.name}. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
