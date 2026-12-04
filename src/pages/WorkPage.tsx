import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import MediaFrame from '../components/MediaFrame';
import RevealSection from '../components/RevealSection';
import TypewriterText from '../components/TypewriterText';
import {
  SELECTED_WORK,
  SITE_URL,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
  type WorkCategory,
} from '../data/siteData';

const FILTERS: ReadonlyArray<'All' | WorkCategory> = [
  'All',
  'Events & Entertainment',
  'Weddings',
  'Real Estate',
  'D2C & Product Brands',
  'Retail & Business Marketing',
];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | WorkCategory>('All');

  const visibleWork =
    activeFilter === 'All'
      ? SELECTED_WORK
      : SELECTED_WORK.filter((item) => item.category === activeFilter);

  return (
    <>
      <PageSEO
        title="Selected Work & Case Studies — Supreme Ads"
        description="Explore Supreme Ads campaign work across Events & Entertainment, Weddings, Real Estate, D2C & Product Brands, and Retail & Business Marketing in India."
        path="/work"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Selected Work — Supreme Ads',
          url: `${SITE_URL}/work`,
          description:
            'Campaign strategy, creative execution, and sales workflows across Indian industries.',
        }}
      />

      <section className="bg-white pt-12 pb-12 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548] sm:text-sm">
              Selected Work &amp; Case Studies
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="GOOD IDEAS. REAL CAMPAIGNS."
                speedMs={26}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">MEANINGFUL WORK.</span>
            </h1>
            <p className="type-body mt-5 max-w-2xl text-[#596579]">
              Creative that gets attention. Marketing that works harder. Each showcase below outlines
              the client sector, project objective, campaign strategy, and deliverables—presented
              honestly without invented vanity metrics.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter case studies by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[42px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
                  activeFilter === filter
                    ? 'border-[#1838E8] bg-[#1838E8] text-white'
                    : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      <RevealSection className="bg-[#F5F8FC] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] space-y-10 px-5 sm:px-6 lg:px-8">
          {visibleWork.map((project, index) => (
            <article
              key={project.id}
              data-reveal
              className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white lg:grid-cols-12 lg:items-stretch"
            >
              <div className={`relative lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <MediaFrame
                  src={project.image}
                  alt={project.imageAlt}
                  aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[400px]"
                  className="border-0 rounded-none"
                  priority={index === 0}
                />
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: project.accentColor }}
                />
              </div>

              <div
                className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                    {project.clientLabel} · {project.cityContext}
                  </p>
                  <h2 className="type-h3 mt-3 text-[#202431]">{project.title}</h2>

                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#596579] sm:text-[15px]">
                    <div>
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#202431]">
                        Project Objective
                      </p>
                      <p className="mt-1">{project.objective}</p>
                    </div>

                    <div>
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#202431]">
                        Campaign Strategy
                      </p>
                      <p className="mt-1">{project.strategy}</p>
                    </div>

                    <div>
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#202431]">
                        Work Delivered
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {project.workCompleted.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#1838E8]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5EAF2] pt-5">
                  <span className="text-xs text-[#596579]">{project.verifiedOutcomeNote}</span>
                  <Link
                    to={project.linkedServicePath}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#1838E8] hover:underline"
                  >
                    <span>{project.linkedServiceLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </RevealSection>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#1838E8] p-8 text-white sm:flex-row sm:items-center sm:p-12">
            <div>
              <h2 className="type-h3 text-white">
                Want to see creative and funnel work tailored to your sector?
              </h2>
              <p className="mt-2 text-sm text-white/85 sm:text-base">
                Let&apos;s walk through relevant examples and discuss how we can approach your
                customers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A5E65A] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                <span>{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
