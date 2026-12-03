import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import RevealSection from '../components/RevealSection';
import TypewriterText from '../components/TypewriterText';
import { SERVICE_LIST } from '../data/servicePages';
import { SITE_URL } from '../data/siteData';

const CATEGORIES = [
  'All',
  'Performance Advertising',
  'Industry Verticals',
  'Brand & Web',
  'CRM & Sales Systems',
] as const;

const CATEGORY_COLORS: Record<string, string> = {
  'Performance Advertising': '#1838E8',
  'Industry Verticals': '#FF6548',
  'Brand & Web': '#8657E8',
  'CRM & Sales Systems': '#101D35',
};

export default function ServicesIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICE_LIST
      : SERVICE_LIST.filter((s) => s.category === selectedCategory);

  return (
    <>
      <PageSEO
        title="Services — Meta Ads, Lead Generation, Websites & CRM | Supreme Ads"
        description="Explore all 14 performance marketing, industry lead generation, website development, social media, and CRM sales automation services offered by Supreme Ads across India."
        path="/services"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Supreme Ads Services',
          url: `${SITE_URL}/services`,
          description:
            'Complete performance marketing, industry lead generation, website development, and CRM automation services.',
        }}
      />

      <section className="bg-white pt-12 pb-14 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              Services &amp; Capabilities
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="IDEAS THAT GET ATTENTION."
                speedMs={24}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">
                CAMPAIGNS THAT MOVE BUSINESS.
              </span>
            </h1>
            <p className="type-body mt-4 max-w-2xl text-[#596579]">
              More than clicks. A better way to grow. Explore how our creative, media, web, and
              CRM teams connect every step from first impression to closed customer.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter services by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[42px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
                  selectedCategory === cat
                    ? 'border-[#1838E8] bg-[#1838E8] text-white'
                    : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <RevealSection className="bg-[#F5F8FC] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, idx) => {
              const accent = CATEGORY_COLORS[service.category] || '#1838E8';
              return (
                <Link
                  key={service.slug}
                  to={service.path}
                  data-reveal
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ backgroundColor: accent }}
                  />

                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#596579]">
                      <span
                        className="font-heading font-extrabold tabular-nums"
                        style={{ color: accent }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                    </div>
                    <h2 className="type-h3 mt-4 text-[#202431] group-hover:text-[#1838E8]">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#596579]">
                      {service.heroSummary}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAF2] pt-4 text-sm font-bold text-[#202431] group-hover:text-[#1838E8]">
                    <span>Explore {service.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </RevealSection>
    </>
  );
}
