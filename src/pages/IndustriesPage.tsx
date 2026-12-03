import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import RevealSection from '../components/RevealSection';
import TypewriterText from '../components/TypewriterText';
import { IMAGES, INDIAN_CITIES, SITE_URL } from '../data/siteData';

const SECTOR_PLAYBOOKS = [
  {
    title: 'Real Estate',
    accent: '#1838E8',
    image: IMAGES.realEstate,
    imageAlt: 'Luxury Indian residential real estate development',
    buyerMindset:
      'High-consideration family or investor decision involving location commute, builder track record, possession timelines, and budget clarity.',
    howWeHelp:
      'Micro-market Meta Ads, RERA-clear project landing pages, budget qualification forms, and structured CRM site-visit pipelines.',
    path: '/services/real-estate-marketing',
  },
  {
    title: 'Events & Entertainment',
    accent: '#A5E65A',
    image: IMAGES.weddingVenue,
    imageAlt: 'Evening outdoor event venue illuminated with architectural lights',
    buyerMindset:
      'Time-bound registrations for ticketed consumer shows and high-value B2B exhibitor or sponsor bookings.',
    howWeHelp:
      'Phased early-bird to final-week ad bursts, fast mobile schedule pages, and automated WhatsApp attendance reminders.',
    path: '/services/event-marketing',
  },
  {
    title: 'Weddings',
    accent: '#FF6548',
    image: IMAGES.weddingVenue,
    imageAlt: 'Upscale Indian wedding courtyard venue with floral mandap',
    buyerMindset:
      'Seasonal calendar windows where couples seek aesthetic appeal while parents evaluate capacity, hospitality, catering, and budget fit.',
    howWeHelp:
      'Reels & carousel venue showcases, guest-count & date qualification forms, and instant WhatsApp brochure delivery.',
    path: '/services/wedding-lead-generation',
  },
  {
    title: 'Private Theatres',
    accent: '#8657E8',
    image: IMAGES.privateTheatre,
    imageAlt: 'Luxury boutique private theatre room for celebrations',
    buyerMindset:
      'Occasion-driven local bookings for birthdays, proposals, anniversaries, and friend-group screenings.',
    howWeHelp:
      'Hyper-local radius targeting by celebration occasion, fast mobile package pages, and weekday occupancy offers.',
    path: '/services/private-theatre-marketing',
  },
  {
    title: 'B2B',
    accent: '#1838E8',
    image: IMAGES.b2bFacility,
    imageAlt: 'Modern Indian B2B corporate and manufacturing workspace',
    buyerMindset:
      'Longer multi-stakeholder purchase cycles centered on technical reliability, compliance, capacity, and timely quotations.',
    howWeHelp:
      'Decision-maker targeting, spec-driven corporate websites, and structured CRM deal-stage follow-up systems.',
    path: '/services/b2b-marketing',
  },
  {
    title: 'B2C',
    accent: '#8657E8',
    image: IMAGES.heroStudio,
    imageAlt: 'Modern brand team structuring local B2C consumer growth campaigns',
    buyerMindset:
      'Local buyers comparing proximity, specialist credibility, and effortless appointment or showroom visit booking.',
    howWeHelp:
      'Pin-code Meta Ads, Click-to-WhatsApp appointment funnels, and front-desk lead tracking.',
    path: '/services/b2c-marketing',
  },
  {
    title: 'D2C & E-commerce',
    accent: '#FF6548',
    image: IMAGES.d2cProduct,
    imageAlt: 'Indian D2C personal care products on white travertine pedestal',
    buyerMindset:
      'Mobile shoppers looking for genuine product proof, ingredient or quality clarity, and seamless checkout.',
    howWeHelp:
      'Creative hook testing, Meta Advantage+ catalog scaling, storefront UX fixes, and repeat-purchase flows.',
    path: '/services/d2c-ecommerce',
  },
  {
    title: 'Retail & Local Businesses',
    accent: '#A5E65A',
    image: IMAGES.d2cProduct,
    imageAlt: 'Retail product presentation and commercial launch photography',
    buyerMindset:
      'Neighbourhood shoppers and new-launch buyers deciding whether a store or product is worth visiting or ordering today.',
    howWeHelp:
      'Hyper-local showroom footfall ads, pre-launch demand capture, and high-converting launch pages.',
    path: '/services/product-launch',
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageSEO
        title="Industries & Indian Markets We Serve — Supreme Ads"
        description="Industry-specific Meta Ads, lead generation, and CRM strategies for Real Estate, Events, Weddings, Private Theatres, B2B, B2C, D2C, and Retail across major Indian cities."
        path="/industries"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Industries Served by Supreme Ads',
          url: `${SITE_URL}/industries`,
          description:
            'Tailored customer research, Meta Ads, and CRM sales systems across Indian business sectors and metro markets.',
        }}
      />

      <section className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8657E8] sm:text-sm">
              Industries &amp; Markets
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="EVERY BUSINESS HAS A"
                speedMs={24}
                cursorColorClass="bg-[#8657E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">
                DIFFERENT CUSTOMER.
              </span>
            </h1>
            <p className="type-body mt-5 max-w-2xl text-[#596579]">
              A campaign that works for a D2C skincare bottle will fail for a residential tower or a
              private theatre lounge. We tailor creative hooks, landing experiences, and CRM
              follow-ups to the exact customer you serve.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SECTOR_PLAYBOOKS.map((sector) => (
              <Link
                key={sector.title}
                to={sector.path}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={sector.image}
                    alt={sector.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ backgroundColor: sector.accent }}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h2 className="type-h3 text-[#202431] group-hover:text-[#1838E8]">
                      {sector.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#596579]">
                      <strong className="text-[#202431]">How your customer thinks: </strong>
                      {sector.buyerMindset}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#596579]">
                      <strong className="text-[#202431]">How Supreme Ads helps: </strong>
                      {sector.howWeHelp}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#1838E8]">
                    <span>Explore {sector.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GEO / Indian Metro Coverage */}
      <RevealSection className="bg-[#202431] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A] sm:text-sm">
              Pan-India Market Understanding
            </p>
            <h2 className="type-h2 mt-3 text-white">
              Built for how Indian cities search, enquire, and buy.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Every city corridor has its own buyer expectations, languages, and neighbourhood
              radius patterns.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INDIAN_CITIES.map((city) => (
              <div
                key={city.name}
                data-reveal
                className="rounded-xl border border-white/12 bg-white/[0.04] p-5"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                  <h3 className="font-heading text-base font-bold text-white">{city.name}</h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {city.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </>
  );
}
