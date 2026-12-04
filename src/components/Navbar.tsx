import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { Menu, X, ChevronDown, ArrowRight, MessageCircle, Zap } from 'lucide-react';
import { HEADER_NAV_LINKS, buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../data/siteData';
import { SERVICE_LIST } from '../data/servicePages';

const PRIMARY_MOBILE_LINKS = [
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Our Work', path: '/work' },
  { label: 'About', path: '/about' },
] as const;

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Close menus whenever route changes
  useEffect(() => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
  }, [pathname]);

  // Lock background scroll and handle Escape key while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      return;
    }

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  // Close desktop services mega-menu on Escape
  useEffect(() => {
    if (!servicesMenuOpen) return;
    function handleEsc(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [servicesMenuOpen]);

  const serviceCategories = [
    { name: 'Performance Advertising', accent: '#1838E8' },
    { name: 'Industry Verticals', accent: '#FF6548' },
    { name: 'Brand & Web', accent: '#8657E8' },
    { name: 'CRM & Sales Systems', accent: '#101D35' },
  ] as const;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E5EAF2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px] lg:gap-8 lg:px-8">
          {/* Zone 1: Single-line Bold Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-heading text-[19px] sm:text-[20px] font-extrabold tracking-[-0.03em] text-[#202431] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1838E8]"
          >
            SUPREME <span className="text-[#1838E8]">ADS</span>
          </Link>

          {/* Zone 2: Clean single-line desktop nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-[14px] font-medium tracking-wide text-[#202431]/80"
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
                      <div className="absolute left-1/2 top-full z-50 w-[min(740px,92vw)] -translate-x-1/2 pt-2">
                        <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-2xl shadow-[#101D35]/10">
                          <div className="mb-4 flex items-center justify-between border-b border-[#E5EAF2] pb-3">
                            <span className="font-heading text-sm font-bold text-[#101D35]">
                              Services &amp; Industry Specializations
                            </span>
                            <Link
                              to="/services"
                              onClick={() => setServicesMenuOpen(false)}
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
                                          onClick={() => setServicesMenuOpen(false)}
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

          {/* Zone 3: Crisp Editorial Action Button & Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#202431] bg-white px-5 py-2 text-[13px] font-semibold uppercase tracking-wide text-[#202431] transition-colors duration-150 hover:border-[#1838E8] hover:bg-[#1838E8] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1838E8]"
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Let&apos;s Talk</span>
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5EAF2] bg-white text-[#202431] transition-colors hover:border-[#1838E8] hover:text-[#1838E8] active:bg-[#F5F8FC] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1838E8]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Multi-colour Editorial Scroll Progress Hairline */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="pointer-events-none h-[2.5px] w-full origin-left bg-gradient-to-r from-[#1838E8] via-[#8657E8] via-[#FF6548] to-[#A5E65A]"
          />
        )}
      </header>

      {/* Mobile Drawer rendered OUTSIDE <header> so backdrop-blur never traps fixed positioning */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 top-[66px] z-[90] md:hidden"
        >
          {/* Dimmed backdrop overlay for outside-tap close */}
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-[66px] bg-[#101D35]/45 backdrop-blur-[2px]"
          />

          {/* Scrollable navigation panel */}
          <div
            ref={drawerRef}
            className="relative z-[95] h-full max-h-[calc(100dvh-66px)] w-full overflow-y-auto overscroll-contain border-t border-[#E5EAF2] bg-white px-4 pt-5 pb-[max(2rem,env(safe-area-inset-bottom))] shadow-2xl sm:px-6"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-lg space-y-5">
              {/* Primary Navigation Links */}
              <div className="space-y-1.5 border-b border-[#E5EAF2] pb-5">
                <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#596579]">
                  Navigation
                </p>
                {PRIMARY_MOBILE_LINKS.map((link) => {
                  const isActive =
                    pathname === link.path || pathname.startsWith(`${link.path}/`);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl px-3.5 text-base font-bold transition-colors ${
                        isActive
                          ? 'bg-[#F5F8FC] text-[#1838E8]'
                          : 'text-[#202431] hover:bg-[#F5F8FC]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-4 w-4 text-[#596579]" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>

              {/* Action CTAs: Let's Talk + WhatsApp Quick Action */}
              <div className="space-y-3 border-b border-[#E5EAF2] pb-5">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#1838E8] px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#101D35]"
                >
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  <span>Let&apos;s Talk</span>
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-[#202431] bg-[#F5F8FC] px-5 py-3 text-sm font-bold text-[#202431] transition-colors hover:bg-[#A5E65A] hover:border-[#A5E65A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1838E8]" aria-hidden="true" />
                  <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </div>

              {/* Collapsible All Services & Specializations */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesExpanded}
                  onClick={() => setMobileServicesExpanded((prev) => !prev)}
                  className="flex min-h-[46px] w-full items-center justify-between rounded-xl px-3 text-left text-xs font-bold uppercase tracking-wider text-[#596579] hover:bg-[#F5F8FC]"
                >
                  <span>All 14 Service Specializations</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${
                      mobileServicesExpanded ? 'rotate-180 text-[#1838E8]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileServicesExpanded && (
                  <div className="mt-2 grid grid-cols-1 gap-1 pl-1">
                    {SERVICE_LIST.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        onClick={() => setMobileOpen(false)}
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
                )}
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
