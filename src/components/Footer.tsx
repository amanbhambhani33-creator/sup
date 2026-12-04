import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import {
  FOOTER_GROUPS,
  INDIAN_CITIES,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from '../data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#202431] text-white">
      <div className="mx-auto max-w-[1320px] px-4 pt-14 pb-[max(3.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Top brand + direct WhatsApp strip */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <Link
              to="/"
              className="font-heading text-2xl font-extrabold tracking-[-0.03em] text-white"
            >
              SUPREME <span className="text-[#A5E65A]">ADS</span>
            </Link>
            <p className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              TURN CLICKS INTO CUSTOMERS.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
              We bring creative thinking, audience understanding, performance advertising, and
              structured sales systems together for Indian businesses.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#A5E65A] px-6 py-3 text-sm font-bold text-[#101D35] transition-colors hover:bg-[#95d64a] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF6548] hover:bg-[#FF6548] whitespace-nowrap"
            >
              <span>Let&apos;s Talk Growth</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 4-column structured links */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_GROUPS.map((group, idx) => {
            const headingColors = ['#A5E65A', '#FF6548', '#8657E8', '#FFFFFF'];
            return (
              <div key={group.heading}>
                <h3
                  className="font-heading text-sm font-bold tracking-wide"
                  style={{ color: headingColors[idx % headingColors.length] }}
                >
                  {group.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="inline-block py-0.5 text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Indian Markets Covered */}
        <div className="border-b border-white/12 py-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
            Serving Businesses Across India
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            {INDIAN_CITIES.map((city, idx) => (
              <span key={city.name}>
                {city.name}
                {idx < INDIAN_CITIES.length - 1 && (
                  <span className="mx-2 text-white/35" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Supreme Ads. We know your customer.</p>
          <p>
            WhatsApp:{' '}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 underline-offset-4 hover:text-[#A5E65A] hover:underline"
            >
              {WHATSAPP_NUMBER_DISPLAY}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
