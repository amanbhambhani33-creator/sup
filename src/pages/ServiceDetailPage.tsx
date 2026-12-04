import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, MessageCircle } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import MediaFrame from '../components/MediaFrame';
import RevealSection from '../components/RevealSection';
import ContactForm from '../components/ContactForm';
import { SERVICE_PAGES } from '../data/servicePages';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

const CATEGORY_ACCENT: Record<string, string> = {
  'Performance Advertising': '#1838E8',
  'Industry Verticals': '#FF6548',
  'Brand & Web': '#8657E8',
  'CRM & Sales Systems': '#101D35',
};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? SERVICE_PAGES[slug] : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const accent = CATEGORY_ACCENT[service.category] || '#1838E8';

  const related = service.relatedPaths
    .map((p) => Object.values(SERVICE_PAGES).find((item) => item.path === p))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        provider: {
          '@type': 'Organization',
          name: 'Supreme Ads',
          url: SITE_URL,
        },
        areaServed: 'India',
        description: service.seoDescription,
        url: `${SITE_URL}${service.path}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <PageSEO
        title={service.seoTitle}
        description={service.seoDescription}
        path={service.path}
        schema={serviceSchema}
      />

      {/* Hero Section */}
      <section className="bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm">
            <Link to="/" className="hover:text-[#202431]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/services" className="hover:text-[#202431]">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold" style={{ color: accent }}>
              {service.title}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p
                className="text-xs font-bold uppercase tracking-[0.14em] sm:text-sm"
                style={{ color: accent }}
              >
                {service.kicker}
              </p>
              <h1 className="type-h1-page mt-3 text-[#202431]">{service.heroHeading}</h1>
              <p className="type-body mt-5 text-[#596579]">{service.heroSummary}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accent }}
                >
                  <span>Let&apos;s Talk Growth</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Supreme Ads, I want to learn more about ${service.title} for my business.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#202431] bg-white px-5 py-3 text-sm font-bold text-[#202431] hover:bg-[#F5F8FC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1838E8]" aria-hidden="true" />
                  <span>{WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -right-4 h-64 w-64 rounded-full opacity-55 blur-3xl"
                style={{
                  background: `radial-gradient(circle, ${accent} 0%, #A5E65A 70%, transparent 100%)`,
                }}
              />
              <MediaFrame
                src={service.image}
                alt={service.imageAlt}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[400px]"
                className="relative z-10 rounded-3xl border-2 border-white shadow-xl shadow-[#101D35]/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Insight + Who It Is For */}
      <RevealSection className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12" data-reveal>
            <div className="rounded-2xl bg-[#202431] p-7 text-white sm:p-9 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                We Know Your Customer
              </p>
              <h2 className="type-h3 mt-3 text-white">
                Good campaigns start with the right audience.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/85 sm:text-base">
                {service.customerTruth}
              </p>
              <p className="mt-5 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/75">
                <strong className="text-white">Indian Market Context: </strong>
                {service.indianMarketNuance}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-7 sm:p-9 lg:col-span-6">
              <p
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: accent }}
              >
                Who This Is Built For
              </p>
              <h2 className="type-h3 mt-3 text-[#202431]">Ideal business fit</h2>
              <ul className="mt-5 space-y-3.5">
                {service.whoIsItFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#596579]">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0"
                      style={{ color: accent }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* What We Deliver */}
      <RevealSection className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl" data-reveal>
            <p
              className="text-xs font-bold uppercase tracking-[0.14em] sm:text-sm"
              style={{ color: accent }}
            >
              How We Execute
            </p>
            <h2 className="type-h2 mt-3 text-[#202431]">
              What Supreme Ads builds for{' '}
              <span className="highlight-lime inline-block text-[#101D35]">{service.title}.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.whatWeDo.map((step) => (
              <div
                key={step.number}
                data-reveal
                className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-7"
              >
                <span
                  className="font-heading text-lg font-extrabold tabular-nums"
                  style={{ color: accent }}
                >
                  {step.number}.
                </span>
                <h3 className="type-h3 mt-2 text-[#202431]">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#596579]">{step.detail}</p>
              </div>
            ))}
          </div>

          <div
            data-reveal
            className="mt-8 rounded-2xl p-7 text-white sm:p-9"
            style={{ backgroundColor: accent }}
          >
            <p className="font-heading text-lg font-bold text-white">
              From the first advertisement to the final enquiry
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base">
              {service.growthConnection}
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Common Questions (AEO / GEO) */}
      <RevealSection className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal>
              <p
                className="text-xs font-bold uppercase tracking-[0.14em] sm:text-sm"
                style={{ color: accent }}
              >
                Common Questions
              </p>
              <h2 className="type-h2 mt-3 text-[#202431]">
                Straight answers before you start.
              </h2>
              <p className="mt-3 text-[15px] text-[#596579]">
                Questions Indian business owners ask us about {service.title}.
              </p>

              {service.guideLink && (
                <div className="mt-8 rounded-2xl border border-[#E5EAF2] bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6548]">
                    Featured Comparison Guide
                  </p>
                  <p className="mt-2 font-heading text-base font-bold text-[#202431]">
                    {service.guideLink.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                    {service.guideLink.description}
                  </p>
                  <Link
                    to={service.guideLink.path}
                    className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#1838E8] hover:underline"
                  >
                    <span>Read Full Comparison</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              )}

              {related.length > 0 && (
                <div className="mt-8 border-t border-[#E5EAF2] pt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#202431]">
                    Related Capabilities
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {related.map((rel) => (
                      <Link
                        key={rel.path}
                        to={rel.path}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#1838E8] hover:underline"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 lg:col-span-7" data-reveal>
              {service.faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question} className="rounded-xl border border-[#E5EAF2] bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-heading text-base font-bold text-[#202431]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#596579] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#1838E8]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E5EAF2] px-6 py-4 text-[15px] leading-relaxed text-[#596579]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Inline Enquiry Form */}
      <RevealSection className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start" data-reveal>
            <div className="lg:col-span-5">
              <p
                className="text-xs font-bold uppercase tracking-[0.14em] sm:text-sm"
                style={{ color: accent }}
              >
                Your Next Customer Could Start Here
              </p>
              <h2 className="type-h2 mt-3 text-[#202431]">
                Plan your {service.title} strategy with Supreme Ads.
              </h2>
              <p className="type-body mt-4 text-[#596579]">
                Share your business name, city, and what you want to achieve. We will reply with a
                practical plan built around your customer.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ContactForm defaultService={service.title} />
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
