import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info, MessageCircle } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import RevealSection from '../components/RevealSection';
import TypewriterText from '../components/TypewriterText';
import MediaFrame from '../components/MediaFrame';
import { IMAGES, SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

const COMPARISON_ROWS = [
  {
    factor: 'Buyer Intent',
    portals:
      'Active Search: Buyers visit 99acres or Magicbricks specifically searching to buy, rent, or evaluate nearby resale or ready properties.',
    metaAds:
      'Discovery & Research: Users scroll Instagram Reels or Facebook Feeds and respond to location, lifestyle, pricing, or project walkthrough creatives.',
  },
  {
    factor: 'Lead Ownership',
    portals:
      'Often Shared: Depending on the listing package, a user enquiry may be routed to multiple brokers or developers serving the same locality.',
    metaAds:
      'Exclusive to Your Brand: Enquiries submitted on your Meta Lead Form or project landing page belong solely to your sales team.',
  },
  {
    factor: 'Cost & Pacing Model',
    portals:
      'Package / Subscription Based: Annual or quarterly listing visibility packs and contact credit tiers.',
    metaAds:
      'Flexible Daily Ad Budget: Direct Meta ad spend plus campaign management that can be paused, shifted across projects, or scaled weekly.',
  },
  {
    factor: 'Creative & Brand Control',
    portals:
      'Template Listing UI: Your project sits alongside competing developments inside standardized portal cards.',
    metaAds:
      'Full Brand Narrative: Control video tours, price slabs, RERA highlights, and multi-step buyer qualification questions.',
  },
  {
    factor: 'Sales Follow-Up Need',
    portals:
      'High Speed-to-Call: Rapid calling matters because buyers often speak with multiple agents from the same search session.',
    metaAds:
      'Fast Response + Nurturing: Needs instant WhatsApp confirmation within minutes plus 15–60 day CRM reminders ahead of weekend site visits.',
  },
] as const;

const ARTICLE_FAQS = [
  {
    question: 'Is Supreme Ads affiliated with 99acres or Magicbricks?',
    answer:
      'No. Supreme Ads is an independent digital marketing agency. We are not affiliated with, endorsed by, or partnered with 99acres, Magicbricks, or any third-party property portal, and we do not sell leads sourced from those portals.',
  },
  {
    question: 'When do property portals perform well compared to Facebook Ads?',
    answer:
      'Property portals tend to suit ready-to-move resale flats, rentals, and brokers serving urgent neighbourhood buyers who are actively searching today. Facebook and Instagram Ads tend to suit new residential launches, plotted developments, luxury projects, and channel partners seeking exclusive branded enquiries.',
  },
  {
    question: 'Can builders and channel partners combine portals with Meta Ads?',
    answer:
      'Yes. Many Indian real estate teams use portals to capture immediate active-search demand while running Facebook and Instagram Ads to build exclusive mid-funnel pipelines routed into one centralized CRM.',
  },
] as const;

export default function RealEstatePortalComparisonPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline:
          'Property Portals vs Facebook and Instagram Ads: Which Is Better for Real Estate Enquiries?',
        description:
          'An independent comparison of property portals such as 99acres and Magicbricks versus Facebook and Instagram Meta Ads for real estate lead generation in India.',
        author: {
          '@type': 'Organization',
          name: 'Supreme Ads',
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Supreme Ads',
          url: SITE_URL,
        },
        mainEntityOfPage: `${SITE_URL}/insights/property-portals-vs-facebook-instagram-ads`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: ARTICLE_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Property Portals vs Facebook & Instagram Ads for Real Estate | Supreme Ads"
        description="Neutral comparison of property portals (99acres, Magicbricks) vs Facebook & Instagram Meta Ads for real estate buyer enquiries, cost structure, and CRM site visits."
        path="/insights/property-portals-vs-facebook-instagram-ads"
        schema={schema}
      />

      {/* Article Hero */}
      <section className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-18">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm">
            <Link to="/" className="hover:text-[#202431]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/services/real-estate-marketing" className="hover:text-[#202431]">
              Real Estate Marketing
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">Property Portals vs Meta Ads</span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548] sm:text-sm">
                Real Estate Lead Generation Guide
              </p>
              <h1 className="type-h1-page mt-3 text-[#202431]">
                <TypewriterText
                  text="Property Portals vs Facebook and Instagram Ads:"
                  speedMs={20}
                  cursorColorClass="bg-[#1838E8]"
                />{' '}
                <span className="highlight-lime inline-block text-[#101D35]">
                  Which Is Better for Real Estate Enquiries?
                </span>
              </h1>
              <p className="type-body mt-5 max-w-2xl text-[#596579]">
                Indian builders, developers, and channel partners often ask whether to invest their
                marketing budget into established property portals like 99acres and Magicbricks or
                run dedicated Facebook and Instagram Meta Ads campaigns. Both channels generate
                property enquiries, but they work very differently.
              </p>

              {/* Clear Independence Notice */}
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-4 text-xs leading-relaxed text-[#596579] sm:text-sm">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1838E8]" aria-hidden="true" />
                <p>
                  <strong className="text-[#101D35]">Independent Comparison Note: </strong>
                  Supreme Ads is an independent performance marketing agency and is not affiliated
                  with, endorsed by, or partnered with 99acres, Magicbricks, or any property portal.
                  We do not sell portal leads.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                src={IMAGES.realEstate}
                alt="Modern residential apartments representing real estate lead generation campaigns in India"
                aspectClass="aspect-[4/3]"
                className="rounded-3xl border-2 border-white shadow-xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <RevealSection className="bg-[#F5F8FC] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              Channel Breakdown
            </p>
            <h2 className="type-h2 mt-3 text-[#202431]">
              How property portals and Meta Ads compare across 5 real factors.
            </h2>
          </div>

          <div className="mt-10 space-y-4" data-reveal>
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.factor}
                className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E5EAF2] bg-white p-5 sm:p-7 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-heading text-lg font-extrabold text-[#101D35]">
                    {row.factor}
                  </h3>
                </div>
                <div className="rounded-xl bg-[#F5F8FC] p-4 lg:col-span-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                    Property Portals (e.g., 99acres / Magicbricks)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#202431]">{row.portals}</p>
                </div>
                <div className="rounded-xl border border-[#1838E8]/20 bg-[#1838E8]/[0.04] p-4 lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1838E8]">
                    Facebook &amp; Instagram Ads (Meta Ads)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#202431]">{row.metaAds}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Practical Selection Guidance */}
      <RevealSection className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12" data-reveal>
            <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6 sm:p-8 lg:col-span-6">
              <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#FF6548]">
                When Property Portals Fit Better
              </span>
              <h2 className="type-h3 mt-2 text-[#202431]">
                Best for active search &amp; immediate secondary inventory
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#596579] sm:text-base">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#FF6548]" aria-hidden="true" />
                  <span>
                    Ready-to-move resale flats or rental inventory where buyers already know the
                    exact sector or pin code.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#FF6548]" aria-hidden="true" />
                  <span>
                    Local property dealers with a fast telecalling desk ready to reach shared leads
                    immediately.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#1838E8] p-6 text-white sm:p-8 lg:col-span-6">
              <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#A5E65A]">
                When Facebook &amp; Instagram Ads Fit Better
              </span>
              <h2 className="type-h3 mt-2 text-white">
                Best for exclusive project pipelines, launches &amp; brand positioning
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/90 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#A5E65A]" aria-hidden="true" />
                  <span>
                    New residential launches, commercial SCOs, plotted projects, and luxury homes
                    requiring visual storytelling.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#A5E65A]" aria-hidden="true" />
                  <span>
                    Channel partners and developers wanting exclusive property buyer leads synced
                    directly into their CRM for weekend site visits.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 3-Step Evaluation Framework */}
          <div className="mt-10 rounded-2xl bg-[#202431] p-6 text-white sm:p-10" data-reveal>
            <h2 className="type-h3 text-white">
              How smart real estate teams evaluate any lead channel
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
              Do not judge a channel solely by cost per form fill. Track three practical indicators
              over a full 30-day cycle inside your CRM: how many buyers answer within 10 minutes,
              how many match your ticket size and location corridor, and your true cost per
              completed site visit.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/services/real-estate-marketing"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-6 py-3 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
              >
                <span>Explore Real Estate Marketing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello Supreme Ads, I read your Real Estate Property Portals vs Meta Ads guide and want to discuss a campaign.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
