import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { Menu, X, ChevronDown, ArrowRight, MessageCircle, Zap } from 'lucide-react';
import { HEADER_NAV_LINKS, buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../data/siteData';
import { SERVICE_LIST } from '../data/servicePages';

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const serviceCategories = [
    { name: 'Performance Advertising', accent: '#1838E8' },
    { name: 'Industry Verticals', accent: '#FF6548' },
    { name: 'Brand & Web', accent: '#8657E8' },
    { name: 'CRM & Sales Systems', accent: '#101D35' },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5EAF2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Zone 1: Single-line Bold Wordmark */}
        <Link
          to="/"
          className="font-heading text-[20px] font-extrabold tracking-[-0.03em] text-[#202431] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1838E8]"
        >
          SUPREME <span className="text-[#1838E8]">ADS</span>
        </Link>

        {/* Zone 2: Clean single-line desktop nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium tracking-wide text-[#202431]/80"
        >
          {HEADER_NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.path || pathname.startsWith(`${item.path}/`);

            if (item.path === '/services') {
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      to={item.path}
                      className={`py-2 uppercase transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#1838E8] font-semibold'
                          : 'hover:text-[#1838E8]'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={servicesMenuOpen}
                      aria-label="Toggle services menu"
                      onClick={() => setServicesMenuOpen((prev) => !prev)}
                      className="inline-flex h-7 w-6 items-center justify-center rounded text-[#596579] hover:text-[#1838E8] focus-visible:outline-2 focus-visible:outline-[#1838E8]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          servicesMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {servicesMenuOpen && (
                    <div className="absolute left-1/2 top-full z-50 w-[740px] -translate-x-1/2 pt-2">
                      <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-2xl shadow-[#101D35]/10">
                        <div className="mb-4 flex items-center justify-between border-b border-[#E5EAF2] pb-3">
                          <span className="font-heading text-sm font-bold text-[#101D35]">
                            Services &amp; Industry Specializations
                          </span>
                          <Link
                            to="/services"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1838E8] hover:underline"
                          >
                            View all services
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                          {serviceCategories.map((cat) => (
                            <div key={cat.name}>
                              <p
                                className="mb-2 text-xs font-bold uppercase tracking-wider"
                                style={{ color: cat.accent }}
                              >
                                {cat.name}
                              </p>
                              <ul className="space-y-1">
                                {SERVICE_LIST.filter((s) => s.category === cat.name).map(
                                  (service) => (
                                    <li key={service.path}>
                                      <Link
                                        to={service.path}
                                        className={`block rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                                          pathname === service.path
                                            ? 'bg-[#F5F8FC] font-semibold text-[#1838E8]'
                                            : 'text-[#202431] hover:bg-[#F5F8FC] hover:text-[#1838E8]'
                                        }`}
                                      >
                                        {service.title}
                                      </Link>
                                    </li>
                                  )
                                )}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`py-2 uppercase transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#1838E8] font-semibold' : 'hover:text-[#1838E8]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Crisp Editorial Action Button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full border border-[#202431] bg-white px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-[#202431] transition-colors duration-150 hover:border-[#1838E8] hover:bg-[#1838E8] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1838E8]"
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Let&apos;s Talk</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5EAF2] bg-white text-[#202431] md:hidden focus-visible:outline-2 focus-visible:outline-[#1838E8]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Multi-colour Editorial Scroll Progress Hairline */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#1838E8] via-[#8657E8] via-[#FF6548] to-[#A5E65A]"
        />
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-white px-5 py-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="space-y-6 pb-10">
            <div className="space-y-1 border-b border-[#E5EAF2] pb-5">
              {[
                { label: 'Home', path: '/' },
                ...HEADER_NAV_LINKS,
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex min-h-[48px] items-center justify-between rounded-lg px-3 text-base font-semibold ${
                    pathname === link.path
                      ? 'bg-[#F5F8FC] text-[#1838E8]'
                      : 'text-[#202431] hover:bg-[#F5F8FC]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#596579]" />
                </Link>
              ))}
            </div>

            <div>
              <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-[#596579]">
                All Services &amp; Specializations
              </p>
              <div className="grid grid-cols-1 gap-1">
                {SERVICE_LIST.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                      pathname === service.path
                        ? 'bg-[#F5F8FC] font-semibold text-[#1838E8]'
                        : 'text-[#596579] hover:bg-[#F5F8FC] hover:text-[#202431]'
                    }`}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E5EAF2] pt-5">
              <Link
                to="/contact"
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#1838E8] px-5 py-3 text-base font-semibold text-white"
              >
                Let&apos;s Talk Growth
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-5 py-3 text-base font-semibold text-[#202431]"
              >
                <MessageCircle className="h-4 w-4 text-[#1838E8]" />
                <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
