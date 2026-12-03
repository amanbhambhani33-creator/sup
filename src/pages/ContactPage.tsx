import { MessageCircle, Check, Clock, ShieldCheck } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import ContactForm from '../components/ContactForm';
import TypewriterText from '../components/TypewriterText';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

export default function ContactPage() {
  return (
    <>
      <PageSEO
        title="Contact Supreme Ads — Let's Talk Growth"
        description="Get in touch with Supreme Ads via our enquiry form or WhatsApp (+91 9667173693) to discuss Meta Ads, lead generation, website development, and CRM sales systems."
        path="/contact"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Supreme Ads',
          url: `${SITE_URL}/contact`,
          description:
            'Reach Supreme Ads on WhatsApp at +91 9667173693 or submit a discovery call request.',
        }}
      />

      <section className="bg-white pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
                Contact Supreme Ads
              </p>
              <h1 className="type-h1-page mt-3 text-[#202431]">
                <TypewriterText
                  text="YOUR NEXT CUSTOMER"
                  speedMs={24}
                  cursorColorClass="bg-[#1838E8]"
                />{' '}
                <span className="highlight-lime inline-block text-[#101D35]">COULD START HERE.</span>
              </h1>
              <p className="type-body mt-4 text-[#596579]">
                Let&apos;s understand your business, find your audience, and create something that
                moves your business forward.
              </p>

              {/* Vibrant Direct WhatsApp Box */}
              <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#1838E8] p-7 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                  Direct WhatsApp
                </p>
                <p className="mt-2 font-heading text-2xl font-extrabold text-white tabular-nums">
                  {WHATSAPP_NUMBER_DISPLAY}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Prefer chatting directly? Message us on WhatsApp and tell us about your business
                  and target customers.
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-5 py-3 text-sm font-bold uppercase tracking-wide text-[#101D35] transition-colors hover:bg-[#95d64a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp Now</span>
                </a>
              </div>

              <div className="mt-8 space-y-4 rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6">
                <h2 className="font-heading text-base font-bold text-[#202431]">
                  What happens after you reach out
                </h2>
                <ul className="space-y-3 text-sm text-[#596579]">
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1838E8]" aria-hidden="true" />
                    <span>We review your industry, city market, and current customer journey.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6548]" aria-hidden="true" />
                    <span>
                      On our discovery call, we focus on audience clarity, creative direction, and
                      sales follow-up readiness.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8657E8]"
                      aria-hidden="true"
                    />
                    <span>
                      No aggressive sales pressure and no unrealistic ranking promises—just a clear
                      plan tailored to your business.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
