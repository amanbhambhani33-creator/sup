import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Check,
  ChevronDown,
  Bell,
  UserCheck,
  FileText,
  Clock,
} from 'lucide-react';
import PageSEO from '../components/PageSEO';
import MediaFrame from '../components/MediaFrame';
import RevealSection from '../components/RevealSection';
import TypewriterText from '../components/TypewriterText';
import {
  IMAGES,
  SELECTED_WORK,
  SITE_URL,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
  type WorkCategory,
} from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const EDITORIAL_SERVICES = [
  {
    num: '01',
    title: 'META ADS & PERFORMANCE MARKETING',
    accent: '#1838E8',
    textOnAccent: '#FFFFFF',
    summary:
      'Good campaigns start with the right audience. We craft thumb-stopping Instagram Reels, carousels, and Facebook campaigns built around real buyer triggers.',
    deliverables: ['Audience Research', 'Creative Testing', 'Conversion API Setup'],
    image: IMAGES.heroStudio,
    imageAlt: 'Creative performance marketing team reviewing Meta Ads strategy',
    path: '/services/meta-ads',
  },
  {
    num: '02',
    title: 'LEAD GENERATION',
    accent: '#FF6548',
    textOnAccent: '#FFFFFF',
    summary:
      'Your next customer could be one click away—if the enquiry flow filters out casual browsers and brings serious buyers straight to your sales team.',
    deliverables: ['Qualifying Forms', 'WhatsApp Funnels', 'Cost-Per-Quality Optimization'],
    image: IMAGES.b2bFacility,
    imageAlt: 'Business development team handling high-intent lead generation enquiries',
    path: '/services/lead-generation',
  },
  {
    num: '03',
    title: 'SOCIAL MEDIA & CONTENT',
    accent: '#8657E8',
    textOnAccent: '#FFFFFF',
    summary:
      'Creative that gets attention. Content that answers real customer doubts and turns profile visitors into warm enquiries.',
    deliverables: ['Reels Direction', 'Editorial Carousels', 'Profile Trust Systems'],
    image: IMAGES.d2cProduct,
    imageAlt: 'Studio visual content production for modern consumer brands',
    path: '/services/social-media-management',
  },
  {
    num: '04',
    title: 'REAL ESTATE MARKETING',
    accent: '#1838E8',
    textOnAccent: '#FFFFFF',
    summary:
      'From micro-market targeting to weekend site-visit follow-ups, we connect residential and commercial projects with verified homebuyers.',
    deliverables: ['Site-Visit Funnels', 'Project Landing Pages', 'Buyer Qualification'],
    image: IMAGES.realEstate,
    imageAlt: 'Modern Indian luxury residential project architecture at golden hour',
    path: '/services/real-estate-marketing',
  },
  {
    num: '05',
    title: 'EVENT & WEDDING MARKETING',
    accent: '#FF6548',
    textOnAccent: '#FFFFFF',
    summary:
      'Fill celebration calendars and event venues by speaking to both emotional inspiration and practical family or corporate decision-makers.',
    deliverables: ['Seasonal Venue Campaigns', 'Ticket & Exhibitor Leads', 'Private Theatre Slots'],
    image: IMAGES.weddingVenue,
    imageAlt: 'Upscale Indian wedding courtyard venue decorated for evening celebration',
    path: '/services/wedding-lead-generation',
  },
  {
    num: '06',
    title: 'D2C & PRODUCT GROWTH',
    accent: '#A5E65A',
    textOnAccent: '#101D35',
    summary:
      'Scale consumer brands and new product launches with creative hook testing, storefront conversion clarity, and repeat-purchase flows.',
    deliverables: ['Product Launch Bursts', 'Advantage+ Catalogs', 'Storefront UX'],
    image: IMAGES.d2cProduct,
    imageAlt: 'Commercial studio photography of Indian D2C wellness bottles',
    path: '/services/d2c-ecommerce',
  },
  {
    num: '07',
    title: 'WEBSITE DEVELOPMENT',
    accent: '#8657E8',
    textOnAccent: '#FFFFFF',
    summary:
      'Fast, mobile-first websites and campaign landing pages engineered to turn paid clicks into clear customer action.',
    deliverables: ['Core Web Vitals', 'Conversion Copy', 'SEO & Schema Architecture'],
    image: IMAGES.privateTheatre,
    imageAlt: 'Boutique modern space representing conversion-ready brand websites',
    path: '/services/website-development',
  },
  {
    num: '08',
    title: 'CRM & SALES SYSTEMS',
    accent: '#101D35',
    textOnAccent: '#FFFFFF',
    summary:
      'From the first advertisement to the final enquiry—organize leads, automate instant WhatsApp greetings, and track every sales follow-up.',
    deliverables: ['Lead Tracking', 'Pipeline Stages', 'Follow-Up Automation'],
    image: IMAGES.b2bFacility,
    imageAlt: 'Modern Indian enterprise team managing structured CRM sales pipelines',
    path: '/services/crm-sales-automation',
  },
];

const INDUSTRY_MOSAIC = [
  {
    title: 'Real Estate',
    subtitle: 'Homebuyers, plots & site visits',
    image: IMAGES.realEstate,
    imageAlt: 'Luxury residential apartment towers in India',
    accent: '#1838E8',
    span: 'lg:col-span-6 lg:row-span-2',
    path: '/services/real-estate-marketing',
  },
  {
    title: 'Weddings',
    subtitle: 'Banquets, resorts & planners',
    image: IMAGES.weddingVenue,
    imageAlt: 'Luxury Indian wedding courtyard venue',
    accent: '#FF6548',
    span: 'lg:col-span-3',
    path: '/services/wedding-lead-generation',
  },
  {
    title: 'Private Theatres',
    subtitle: 'Celebration & screening slots',
    image: IMAGES.privateTheatre,
    imageAlt: 'Boutique luxury private theatre screening room',
    accent: '#8657E8',
    span: 'lg:col-span-3',
    path: '/services/private-theatre-marketing',
  },
  {
    title: 'Events & Entertainment',
    subtitle: 'Ticket sales, expos & summits',
    image: IMAGES.weddingVenue,
    imageAlt: 'Illuminated outdoor event courtyard setup',
    accent: '#A5E65A',
    span: 'lg:col-span-3',
    path: '/services/event-marketing',
  },
  {
    title: 'D2C & E-commerce',
    subtitle: 'Online orders & brand launches',
    image: IMAGES.d2cProduct,
    imageAlt: 'Studio commercial photography of D2C skincare bottles',
    accent: '#FF6548',
    span: 'lg:col-span-3',
    path: '/services/d2c-ecommerce',
  },
  {
    title: 'B2B',
    subtitle: 'Manufacturers, OEMs & enterprise',
    image: IMAGES.b2bFacility,
    imageAlt: 'Modern Indian B2B corporate and industrial facility',
    accent: '#1838E8',
    span: 'lg:col-span-4',
    path: '/services/b2b-marketing',
  },
  {
    title: 'B2C',
    subtitle: 'Clinics, education & local services',
    image: IMAGES.heroStudio,
    imageAlt: 'Customer growth studio supporting B2C consumer services',
    accent: '#8657E8',
    span: 'lg:col-span-4',
    path: '/services/b2c-marketing',
  },
  {
    title: 'Retail & Local Businesses',
    subtitle: 'Showroom footfall & product drops',
    image: IMAGES.d2cProduct,
    imageAlt: 'Retail product presentation on travertine pedestal',
    accent: '#A5E65A',
    span: 'lg:col-span-4',
    path: '/services/product-launch',
  },
];

const AUDIENCE_FACTORS = [
  {
    key: 'interests',
    label: 'Customer Interests',
    headline: 'Speak to what your buyer already pays attention to.',
    explanation:
      'We map lifestyle cues, creator formats, and cultural moments—so your ad feels native to their Instagram or Facebook feed rather than an interruption.',
    adImpact: 'Shapes opening 3-second Reel hooks and visual direction.',
  },
  {
    key: 'behaviour',
    label: 'Buying Behaviour',
    headline: 'Respect whether a buyer acts in 5 minutes or 60 days.',
    explanation:
      'Booking a private theatre happens the same week; buying an apartment or hiring an industrial supplier involves family or team consensus.',
    adImpact: 'Determines whether traffic goes to WhatsApp, Instant Forms, or deep landing pages.',
  },
  {
    key: 'location',
    label: 'Location',
    headline: 'City corridors and pin codes change everything.',
    explanation:
      'Gurugram, Mumbai, Bengaluru, Hyderabad, and Pune buyers search and commute differently. Hyper-local framing builds immediate relevance.',
    adImpact: 'Drives radius segmentation, local landmarks in copy, and regional language nuance.',
  },
  {
    key: 'needs',
    label: 'Audience Needs',
    headline: 'Answer the real question hiding behind the click.',
    explanation:
      'Before spending a rupee, we list the top five doubts your sales team hears on calls—price range, timeline, quality proof, or availability.',
    adImpact: 'Turns ad carousels and landing sections into clear confidence builders.',
  },
  {
    key: 'demand',
    label: 'Product Demand',
    headline: 'Time budgets around real seasonal and festive demand.',
    explanation:
      'Wedding bookings peak months ahead of muhurat dates; D2C gifting surges around festivals; B2B procurement moves on quarterly cycles.',
    adImpact: 'Aligns campaign pacing and offer structure with real market appetite.',
  },
  {
    key: 'response',
    label: 'Campaign Response',
    headline: 'Let real sales conversations decide what scales.',
    explanation:
      'Clicks and likes never tell the full story. We review which creative angles produce qualified calls and adjust spend toward genuine customer demand.',
    adImpact: 'Keeps creative testing grounded in enquiries and closed sales.',
  },
];

const GROWTH_JOURNEY = [
  {
    num: '01.',
    title: 'Understand the business.',
    color: '#1838E8',
    detail: 'Ticket size, city market, margins, and what a good customer looks like.',
  },
  {
    num: '02.',
    title: 'Identify the right audience.',
    color: '#8657E8',
    detail: 'Pinpoint buyer intent, location pockets, and real decision triggers.',
  },
  {
    num: '03.',
    title: 'Create the campaign.',
    color: '#FF6548',
    detail: 'Craft sharp visuals, clear headlines, and mobile-first landing flows.',
  },
  {
    num: '04.',
    title: 'Generate enquiries.',
    color: '#1838E8',
    detail: 'Capture qualified leads with context—not empty one-tap clicks.',
  },
  {
    num: '05.',
    title: 'Manage follow-ups.',
    color: '#A5E65A',
    detail: 'Route every lead instantly with reminders, WhatsApp touchpoints, and owner tracking.',
  },
  {
    num: '06.',
    title: 'Improve performance.',
    color: '#202431',
    detail: 'Feed sales outcomes back into targeting and creatives every single week.',
  },
];

type PipelineFilter = 'All' | 'New Enquiry' | 'Follow-Up Due' | 'Visit Scheduled';

const CONCEPTUAL_CRM_RECORDS: Array<{
  id: string;
  contact: string;
  companyOrContext: string;
  source: string;
  status: Exclude<PipelineFilter, 'All'>;
  owner: string;
  reminder: string;
  activity: string;
}> = [
  {
    id: 'REC-101',
    contact: 'Aarav Mehta (Sample Record)',
    companyOrContext: '3BHK Enquiry · Gurugram Corridor',
    source: 'Meta Lead Form · Family Angle',
    status: 'Visit Scheduled',
    owner: 'R. Verma',
    reminder: 'Saturday 11:30 AM Site Visit',
    activity: 'WhatsApp brochure sent · Budget confirmed',
  },
  {
    id: 'REC-102',
    contact: 'Neha Kapoor (Sample Record)',
    companyOrContext: 'November Wedding · 350 Guests',
    source: 'Instagram Reels · Evening Courtyard',
    status: 'Follow-Up Due',
    owner: 'S. Nair',
    reminder: 'Call back today · 4:00 PM',
    activity: 'Venue deck shared on WhatsApp · Requested menu options',
  },
  {
    id: 'REC-103',
    contact: 'Karan Enterprises (Sample Record)',
    companyOrContext: 'B2B OEM Supply · Pune Hub',
    source: 'Website RFQ Form · Spec Download',
    status: 'New Enquiry',
    owner: 'A. Kulkarni',
    reminder: 'First call due in 15 mins',
    activity: 'Auto-assigned to West Region sales desk',
  },
];

const WHY_STATEMENTS = [
  { num: '01', text: 'We understand your business.', color: '#1838E8' },
  { num: '02', text: 'We study your audience.', color: '#FF6548' },
  { num: '03', text: 'We create campaigns with a clear purpose.', color: '#A5E65A' },
  { num: '04', text: 'We connect advertising with lead management.', color: '#8657E8' },
  { num: '05', text: 'We improve based on campaign performance.', color: '#FFFFFF' },
];

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const heroArtRef = useRef<HTMLDivElement>(null);

  const [heroLineOneDone, setHeroLineOneDone] = useState(false);
  const [heroLineTwoDone, setHeroLineTwoDone] = useState(false);

  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [mobileExpandedService, setMobileExpandedService] = useState<number | null>(0);
  const [workFilter, setWorkFilter] = useState<'All' | WorkCategory>('All');
  const [activeAudienceIndex, setActiveAudienceIndex] = useState(0);
  const [crmFilter, setCrmFilter] = useState<PipelineFilter>('All');

  const activeService = EDITORIAL_SERVICES[activeServiceIndex];
  const activeAudience = AUDIENCE_FACTORS[activeAudienceIndex];

  const filteredWork =
    workFilter === 'All'
      ? SELECTED_WORK
      : SELECTED_WORK.filter((item) => item.category === workFilter);

  const filteredCrmRows =
    crmFilter === 'All'
      ? CONCEPTUAL_CRM_RECORDS
      : CONCEPTUAL_CRM_RECORDS.filter((r) => r.status === crmFilter);

  useEffect(() => {
    const el = heroArtRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      <PageSEO
        title="Supreme Ads — We Turn Clicks Into Customers"
        description="We know your customer. Supreme Ads is a creative performance marketing agency helping Indian businesses attract customers through Meta Ads, websites, and CRM systems."
        path="/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Supreme Ads — We Turn Clicks Into Customers',
          url: `${SITE_URL}/`,
          description:
            'Creative performance marketing, Meta Ads, lead generation, website development, and CRM sales systems.',
        }}
      />

      {/* SECTION 01 — HERO EXPERIENCE */}
      <section className="relative overflow-hidden bg-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Left Bold Typographic Stack */}
            <div className="relative z-10 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
                Supreme Ads · Creative Performance Studio
              </p>

              <h1 className="type-hero mt-4 text-[#202431]">
                <span className="block">
                  <TypewriterText
                    text="WE TURN"
                    speedMs={34}
                    startDelayMs={100}
                    cursorColorClass="bg-[#1838E8]"
                    onComplete={() => setHeroLineOneDone(true)}
                  />
                </span>
                <span className="block">
                  <TypewriterText
                    text="CLICKS INTO"
                    speedMs={30}
                    startDelayMs={60}
                    active={heroLineOneDone}
                    cursorColorClass="bg-[#FF6548]"
                    onComplete={() => setHeroLineTwoDone(true)}
                  />
                </span>
                <span className="block">
                  <span className="highlight-lime inline-block text-[#101D35]">
                    <TypewriterText
                      text="CUSTOMERS."
                      speedMs={32}
                      startDelayMs={60}
                      active={heroLineTwoDone}
                      cursorColorClass="bg-[#1838E8]"
                    />
                  </span>
                </span>
              </h1>

              <p className="mt-5 font-heading text-[clamp(1.25rem,1.2vw+0.9rem,1.875rem)] font-extrabold tracking-tight text-[#1838E8]">
                WE KNOW YOUR CUSTOMER.
              </p>

              <p className="type-body mt-4 max-w-xl text-[#596579]">
                We bring creative thinking, audience understanding and performance marketing
                together to help businesses attract the right customers.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#1838E8] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#101D35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1838E8]"
                >
                  <span>LET&apos;S TALK GROWTH</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/work"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#202431] bg-white px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[#202431] transition-colors duration-150 hover:border-[#FF6548] hover:bg-[#FF6548] hover:text-white"
                >
                  <span>EXPLORE OUR WORK</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Colourful Editorial Visual Collage */}
            <div className="relative lg:col-span-5">
              <div ref={heroArtRef} className="relative mx-auto max-w-[540px] py-4 sm:py-6">
                {/* Luminous Multi-Colour Aura Sphere inspired by visual references */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 right-0 h-[340px] w-[340px] rounded-full opacity-90 blur-2xl sm:h-[420px] sm:w-[420px]"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 35%, #A5E65A 0%, #1838E8 34%, #8657E8 64%, #FF6548 92%)',
                  }}
                />

                {/* Layered Photographic Composition */}
                <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4">
                  <div className="col-span-8">
                    <MediaFrame
                      src={IMAGES.realEstate}
                      alt="Modern Indian architectural campaign photography"
                      aspectClass="aspect-[4/3]"
                      className="rounded-2xl border-2 border-white shadow-2xl shadow-[#101D35]/15"
                      priority
                    />
                  </div>
                  <div className="col-span-4 flex flex-col justify-end">
                    <div className="rounded-2xl bg-[#101D35] p-4 text-white shadow-xl">
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                        Turn Clicks Into Customers
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-white/80">
                        Creative + Audience + Performance + Sales Systems.
                      </p>
                    </div>
                  </div>

                  <div className="col-span-5 -mt-4 sm:-mt-6">
                    <MediaFrame
                      src={IMAGES.d2cProduct}
                      alt="Indian D2C studio commercial product photography"
                      aspectClass="aspect-square"
                      className="rounded-2xl border-2 border-white shadow-xl shadow-[#101D35]/15"
                      priority
                    />
                  </div>
                  <div className="col-span-7">
                    <MediaFrame
                      src={IMAGES.weddingVenue}
                      alt="Indian wedding and event hospitality showcase"
                      aspectClass="aspect-[16/10]"
                      className="rounded-2xl border-2 border-white shadow-xl shadow-[#101D35]/15"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Chapter Index Bar (Inspired by Reference 2) */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#E5EAF2] pt-6 sm:grid-cols-4">
            {[
              { num: '01', label: 'Audience Understanding', href: '#we-know-your-customer' },
              { num: '02', label: 'Creative Campaigns', href: '#services' },
              { num: '03', label: 'Selected Work', href: '#selected-work' },
              { num: '04', label: 'Growth & CRM Systems', href: '#crm-sales' },
            ].map((item) => (
              <a
                key={item.num}
                href={item.href}
                className="group flex items-baseline gap-2.5 text-sm font-semibold text-[#202431] transition-colors hover:text-[#1838E8]"
              >
                <span className="font-heading text-xs font-extrabold text-[#1838E8] tabular-nums">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02 — BRAND MANIFESTO */}
      <RevealSection className="bg-[#F5F8FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-5xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548] sm:text-sm">
              02 · Brand Manifesto
            </p>
            <h2 className="type-h2 mt-3 text-[#202431]">
              <span className="block">WE DON&apos;T JUST RUN ADS.</span>
              <span className="mt-1 block">
                WE UNDERSTAND{' '}
                <span className="highlight-lime inline-block text-[#101D35]">
                  <TypewriterText
                    text="WHO THEY ARE FOR."
                    triggerOnView
                    speedMs={26}
                    cursorColorClass="bg-[#1838E8]"
                  />
                </span>
              </span>
            </h2>
          </div>

          {/* Colour Blocks + Photographic Cutouts */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12" data-reveal>
            <div className="flex flex-col justify-between rounded-2xl bg-[#1838E8] p-7 text-white sm:p-9 lg:col-span-4">
              <div>
                <span className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#A5E65A]">
                  01 · Customer Understanding
                </span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-white">
                  We understand who you want to reach.
                </h3>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-white/85 sm:text-base">
                Before writing a headline or choosing a placement, we study what makes your real
                buyer stop, trust, and enquire.
              </p>
            </div>

            <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-[#FF6548] text-white sm:grid-cols-2 lg:col-span-4">
              <div className="flex flex-col justify-between p-7">
                <span className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#101D35]">
                  02 · Creative Advertising
                </span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-white">
                  Creative that gets attention.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/90">
                  Visuals and hooks tailored for Indian feeds, built around clarity instead of noise.
                </p>
              </div>
              <div className="h-56 sm:h-full">
                <MediaFrame
                  src={IMAGES.weddingVenue}
                  alt="Creative hospitality campaign visual"
                  aspectClass="h-full w-full"
                  className="border-0 rounded-none"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#8657E8] p-7 text-white sm:p-9 lg:col-span-4">
              <div>
                <span className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#A5E65A]">
                  03 · Business Growth
                </span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-white">
                  Marketing that works harder.
                </h3>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-white/85 sm:text-base">
                Every ad connects smoothly to conversion-ready pages and structured sales follow-ups
                so enquiries become customers.
              </p>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 03 — SERVICES (Editorial Interactive Index — Desktop Hover Reveal + Mobile Accordion) */}
      <RevealSection id="services" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
                03 · Services
              </p>
              <h2 className="type-h2 mt-3 text-[#202431]">
                IDEAS THAT GET ATTENTION.
                <br />
                CAMPAIGNS THAT MOVE BUSINESS.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#1838E8] hover:underline whitespace-nowrap shrink-0"
            >
              <span>All 14 Service Pages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start" data-reveal>
            {/* Left Interactive Numbered Editorial List */}
            <div className="divide-y divide-[#E5EAF2] border-y border-[#E5EAF2] lg:col-span-7">
              {EDITORIAL_SERVICES.map((service, idx) => {
                const isActive = activeServiceIndex === idx;
                const isMobileOpen = mobileExpandedService === idx;
                return (
                  <div key={service.num} className="group">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveServiceIndex(idx)}
                      onFocus={() => setActiveServiceIndex(idx)}
                      onClick={() => {
                        setActiveServiceIndex(idx);
                        setMobileExpandedService(isMobileOpen ? null : idx);
                      }}
                      className="flex min-h-[68px] w-full items-center justify-between gap-4 py-5 text-left transition-colors"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className="font-heading text-sm font-extrabold tabular-nums transition-colors"
                          style={{ color: isActive ? service.accent : '#596579' }}
                        >
                          {service.num}.
                        </span>
                        <span
                          className={`font-heading text-lg font-extrabold tracking-tight transition-colors sm:text-2xl ${
                            isActive ? 'text-[#202431]' : 'text-[#202431]/75 group-hover:text-[#202431]'
                          }`}
                        >
                          {service.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className="hidden h-2.5 w-8 rounded-full transition-all duration-200 lg:inline-block"
                          style={{
                            backgroundColor: isActive ? service.accent : '#E5EAF2',
                          }}
                        />
                        <ChevronDown
                          className={`h-5 w-5 text-[#596579] transition-transform lg:hidden ${
                            isMobileOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {/* Mobile Expandable Details */}
                    {isMobileOpen && (
                      <div className="pb-6 lg:hidden">
                        <div
                          className="overflow-hidden rounded-2xl p-5"
                          style={{ backgroundColor: service.accent, color: service.textOnAccent }}
                        >
                          <MediaFrame
                            src={service.image}
                            alt={service.imageAlt}
                            aspectClass="aspect-[16/10]"
                            className="rounded-xl border-0"
                          />
                          <p className="mt-4 text-sm leading-relaxed opacity-95">
                            {service.summary}
                          </p>
                          <Link
                            to={service.path}
                            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#101D35]"
                          >
                            <span>Explore {service.title}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Sticky Coloured Visual Reveal Panel */}
            <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.num}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden rounded-2xl p-7 transition-colors"
                  style={{
                    backgroundColor: activeService.accent,
                    color: activeService.textOnAccent,
                  }}
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest opacity-85">
                    <span>Service {activeService.num}</span>
                    <span>Supreme Ads</span>
                  </div>

                  <div className="mt-4">
                    <MediaFrame
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      aspectClass="aspect-[16/10]"
                      className="rounded-xl border-0"
                    />
                  </div>

                  <h3
                    className="mt-5 font-heading text-2xl font-extrabold leading-tight"
                    style={{ color: activeService.textOnAccent }}
                  >
                    {activeService.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed opacity-90 sm:text-[15px]">
                    {activeService.summary}
                  </p>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide opacity-80">
                    {activeService.deliverables.join(' · ')}
                  </p>

                  <Link
                    to={activeService.path}
                    className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-[#101D35] transition-transform duration-150 hover:scale-[1.02]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 04 — INDUSTRIES (Full-Bleed Charcoal Editorial Photo Mosaic) */}
      <RevealSection className="bg-[#202431] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A] sm:text-sm">
                04 · Industries
              </p>
              <h2 className="type-h2 mt-3 text-white">
                EVERY BUSINESS HAS A DIFFERENT CUSTOMER.
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#A5E65A] hover:underline whitespace-nowrap shrink-0"
            >
              <span>All Industry &amp; City Playbooks</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12" data-reveal>
            {INDUSTRY_MOSAIC.map((ind) => (
              <Link
                key={ind.title}
                to={ind.path}
                className={`group relative overflow-hidden rounded-2xl bg-[#101D35] ${ind.span} min-h-[240px] sm:min-h-[260px]`}
              >
                <img
                  src={ind.image}
                  alt={ind.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Measured Scrim for WCAG AA Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101D35]/95 via-[#101D35]/45 to-transparent" />

                {/* Top Colour Strip */}
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: ind.accent }}
                />

                <div className="relative z-10 flex h-full flex-col justify-end p-6">
                  <h3 className="font-heading text-xl font-extrabold text-white sm:text-2xl">
                    {ind.title}
                  </h3>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <p className="text-sm text-white/80">{ind.subtitle}</p>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* SECTION 05 — SELECTED WORK / CASE STUDIES (Asymmetric Editorial Showcase) */}
      <RevealSection id="selected-work" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548] sm:text-sm">
                05 · Selected Work
              </p>
              <h2 className="type-h2 mt-3 text-[#202431]">
                GOOD IDEAS.
                <br />
                REAL CAMPAIGNS.
                <br />
                <span className="highlight-lime inline-block text-[#101D35]">MEANINGFUL WORK.</span>
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter case studies"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  'All',
                  'Events & Entertainment',
                  'Weddings',
                  'Real Estate',
                  'D2C & Product Brands',
                  'Retail & Business Marketing',
                ] as const
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setWorkFilter(tab)}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    workFilter === tab
                      ? 'border-[#1838E8] bg-[#1838E8] text-white'
                      : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Lead Featured Project (Full-Width 12-Col Editorial Split) */}
          {filteredWork.length > 0 && (
            <div className="mt-12 space-y-10" data-reveal>
              <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E5EAF2] bg-[#F5F8FC] lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <MediaFrame
                    src={filteredWork[0].image}
                    alt={filteredWork[0].imageAlt}
                    aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[440px]"
                    className="border-0 rounded-none"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                  <div>
                    <div
                      className="h-1.5 w-14 rounded-full"
                      style={{ backgroundColor: filteredWork[0].accentColor }}
                    />
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#596579]">
                      {filteredWork[0].clientLabel} · {filteredWork[0].cityContext}
                    </p>
                    <h3 className="type-h3 mt-3 text-[#202431]">{filteredWork[0].title}</h3>

                    <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#596579]">
                      <div>
                        <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#202431]">
                          Project Objective
                        </p>
                        <p className="mt-1">{filteredWork[0].objective}</p>
                      </div>
                      <div>
                        <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#202431]">
                          Campaign Strategy
                        </p>
                        <p className="mt-1">{filteredWork[0].strategy}</p>
                      </div>
                      <div>
                        <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#202431]">
                          Work Delivered
                        </p>
                        <ul className="mt-1.5 space-y-1">
                          {filteredWork[0].workCompleted.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#1838E8]"
                                aria-hidden="true"
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#E5EAF2] pt-5">
                    <p className="text-xs text-[#596579]">{filteredWork[0].verifiedOutcomeNote}</p>
                    <Link
                      to={filteredWork[0].linkedServicePath}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#1838E8] hover:underline"
                    >
                      <span>{filteredWork[0].linkedServiceLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Horizontal Scrollable / Asymmetric Secondary Gallery */}
              {filteredWork.length > 1 && (
                <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-12 lg:overflow-visible lg:pb-0">
                  {filteredWork.slice(1).map((project, idx) => {
                    const colSpan =
                      idx % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-5';
                    return (
                      <article
                        key={project.id}
                        className={`group flex min-w-[300px] snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white sm:min-w-[420px] lg:min-w-0 ${colSpan}`}
                      >
                        <div>
                          <div className="relative">
                            <MediaFrame
                              src={project.image}
                              alt={project.imageAlt}
                              aspectClass="aspect-[16/10]"
                              className="border-0 rounded-none"
                            />
                            <div
                              className="absolute inset-x-0 bottom-0 h-1.5"
                              style={{ backgroundColor: project.accentColor }}
                            />
                          </div>

                          <div className="p-6 sm:p-7">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                              {project.industry} · {project.cityContext}
                            </p>
                            <h3 className="type-h3 mt-2 text-[#202431]">{project.title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-[#596579]">
                              <strong className="text-[#202431]">Objective: </strong>
                              {project.objective}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-[#596579]">
                              <strong className="text-[#202431]">Strategy: </strong>
                              {project.strategy}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 border-t border-[#E5EAF2] px-6 py-4 sm:px-7">
                          <span className="text-xs text-[#596579]">{project.clientLabel}</span>
                          <Link
                            to={project.linkedServicePath}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-[#1838E8] hover:underline whitespace-nowrap shrink-0"
                          >
                            <span>View Service</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="mt-10 text-center" data-reveal>
            <Link
              to="/work"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#202431] bg-white px-7 py-3 text-sm font-bold uppercase tracking-wide text-[#202431] transition-colors hover:bg-[#202431] hover:text-white"
            >
              <span>Open Full Portfolio Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 06 — WE KNOW YOUR CUSTOMER (Electric Blue Full-Colour Section) */}
      <RevealSection
        id="we-know-your-customer"
        className="bg-[#1838E8] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A] sm:text-sm">
              06 · We Know Your Customer
            </p>
            <h2 className="type-h2 mt-3 text-white">
              THE RIGHT MESSAGE.
              <br />
              THE RIGHT PEOPLE.
              <br />
              THE RIGHT MOMENT.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Every creative hook and targeting decision comes directly from understanding how your
              buyer thinks. Select any lens below to see how it shapes your campaign.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12" data-reveal>
            {/* 6 Audience Lenses */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5">
              {AUDIENCE_FACTORS.map((factor, idx) => {
                const isSelected = idx === activeAudienceIndex;
                return (
                  <button
                    key={factor.key}
                    type="button"
                    onClick={() => setActiveAudienceIndex(idx)}
                    className={`flex min-h-[68px] flex-col justify-center rounded-xl border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#A5E65A] bg-[#A5E65A] text-[#101D35]'
                        : 'border-white/20 bg-white/[0.06] text-white hover:bg-white/[0.12]'
                    }`}
                  >
                    <span className="font-heading text-xs font-extrabold uppercase tracking-wider opacity-75 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="mt-1 font-heading text-base font-bold">{factor.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Audience Strategy Card + Photography */}
            <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white text-[#202431] sm:grid-cols-12 lg:col-span-7">
              <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAudience.key}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#1838E8]">
                      {activeAudience.label}
                    </span>
                    <h3 className="type-h3 mt-2 text-[#202431]">{activeAudience.headline}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#596579] sm:text-[15px]">
                      {activeAudience.explanation}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 rounded-xl bg-[#F5F8FC] p-4 border border-[#E5EAF2]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6548]">
                    How This Shapes Your Ad
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#202431]">
                    {activeAudience.adImpact}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-5">
                <MediaFrame
                  src={IMAGES.heroStudio}
                  alt="Supreme Ads creative team shaping audience-first ad strategies"
                  aspectClass="aspect-[4/3] sm:h-full sm:aspect-auto"
                  className="border-0 rounded-none"
                />
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 07 — THE GROWTH SYSTEM (Animated Connected 6-Step Journey) */}
      <RevealSection className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8657E8] sm:text-sm">
              07 · The Growth System
            </p>
            <h2 className="type-h2 mt-3 text-[#202431]">
              <TypewriterText
                text="FROM THE FIRST CLICK TO THE FINAL SALE."
                triggerOnView
                speedMs={24}
                cursorColorClass="bg-[#8657E8]"
              />
            </h2>
          </div>

          <div className="relative mt-14" data-reveal>
            {/* Connecting Line on Desktop */}
            <div
              aria-hidden="true"
              className="absolute top-6 right-8 left-8 hidden h-[2px] bg-gradient-to-r from-[#1838E8] via-[#FF6548] via-[#8657E8] to-[#A5E65A] lg:block"
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
              {GROWTH_JOURNEY.map((step) => (
                <div key={step.num} className="relative flex flex-col">
                  <div
                    className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full font-heading text-sm font-extrabold text-white tabular-nums shadow-sm"
                    style={{
                      backgroundColor: step.color,
                      color: step.color === '#A5E65A' ? '#101D35' : '#FFFFFF',
                    }}
                  >
                    {step.num.replace('.', '')}
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-extrabold leading-snug text-[#202431]">
                    {step.num} {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#596579]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 08 — CRM & SALES MANAGEMENT (Realistic Conceptual Pipeline Visual) */}
      <RevealSection id="crm-sales" className="bg-[#F5F8FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start" data-reveal>
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
                08 · CRM &amp; Sales Management
              </p>
              <h2 className="type-h2 mt-3 text-[#202431]">
                GOOD ENQUIRIES DESERVE GOOD FOLLOW-UPS.
              </h2>
              <p className="type-body mt-4 text-[#596579]">
                Generating an enquiry is half the job. We help businesses connect ads directly into
                organized CRM workflows—so every customer record, reminder, and sales stage stays
                visible.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 text-sm font-semibold text-[#202431]">
                <div className="flex items-center gap-2 rounded-xl border border-[#E5EAF2] bg-white p-3.5">
                  <UserCheck className="h-4 w-4 text-[#1838E8]" aria-hidden="true" />
                  <span>Lead tracking</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#E5EAF2] bg-white p-3.5">
                  <Bell className="h-4 w-4 text-[#FF6548]" aria-hidden="true" />
                  <span>Follow-up reminders</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#E5EAF2] bg-white p-3.5">
                  <Clock className="h-4 w-4 text-[#8657E8]" aria-hidden="true" />
                  <span>Sales pipeline</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#E5EAF2] bg-white p-3.5">
                  <FileText className="h-4 w-4 text-[#101D35]" aria-hidden="true" />
                  <span>Customer records</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/services/crm-sales-automation"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#101D35] px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#1838E8]"
                >
                  <span>Explore CRM Systems</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/services/lead-management"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E5EAF2] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#202431] hover:border-[#202431]"
                >
                  <span>Lead Management</span>
                </Link>
              </div>
            </div>

            {/* Realistic Conceptual CRM Workspace Preview (Explicitly labeled conceptual) */}
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF2] pb-4">
                <div>
                  <p className="font-heading text-base font-bold text-[#202431]">
                    Conceptual Sales Pipeline &amp; Follow-Up Structure
                  </p>
                  <p className="text-xs text-[#596579]">
                    Illustrative workflow layout showing how Supreme Ads structures incoming enquiries
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'New Enquiry', 'Follow-Up Due', 'Visit Scheduled'] as const).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setCrmFilter(tab)}
                        className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          crmFilter === tab
                            ? 'bg-[#1838E8] text-white'
                            : 'bg-[#F5F8FC] text-[#596579] hover:text-[#202431]'
                        }`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {filteredCrmRows.map((row) => (
                  <div
                    key={row.id}
                    className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-heading text-sm font-bold text-[#202431]">
                          {row.contact}
                        </p>
                        <p className="text-xs text-[#596579]">
                          {row.companyOrContext} · {row.source}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#1838E8]">{row.status}</span>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#E5EAF2] pt-3 text-xs text-[#596579] sm:grid-cols-3">
                      <div>
                        <strong className="text-[#202431]">Team Owner: </strong>
                        {row.owner}
                      </div>
                      <div>
                        <strong className="text-[#202431]">Reminder: </strong>
                        {row.reminder}
                      </div>
                      <div>
                        <strong className="text-[#202431]">Activity: </strong>
                        {row.activity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 09 — WHY SUPREME ADS (Bold Charcoal Editorial Composition — Not Cards) */}
      <RevealSection className="bg-[#202431] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548] sm:text-sm">
                09 · Why Supreme Ads
              </p>
              <h2 className="type-h2 mt-3 text-white">WE LOOK BEYOND THE CLICK.</h2>
              <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
                More than clicks. A better way to grow. We work as a creative and performance
                partner focused on the entire chain from attention to enquiry to closed customer.
              </p>
            </div>

            <div className="divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
              {WHY_STATEMENTS.map((item) => (
                <div
                  key={item.num}
                  className="flex items-baseline gap-5 py-5 sm:gap-8 sm:py-6"
                >
                  <span
                    className="font-heading text-base font-extrabold tabular-nums sm:text-lg"
                    style={{ color: item.color }}
                  >
                    {item.num}
                  </span>
                  <p className="font-heading text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-[28px]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 10 — FINAL CTA (Bold Multi-Colour Editorial Composition) */}
      <RevealSection className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div
            data-reveal
            className="relative overflow-hidden rounded-3xl bg-[#101D35] p-8 text-white sm:p-12 lg:p-16"
          >
            {/* Multi-Colour Editorial Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-80 w-80 rounded-full opacity-80 blur-3xl sm:h-[420px] sm:w-[420px]"
              style={{
                background:
                  'radial-gradient(circle, #FF6548 0%, #8657E8 45%, #1838E8 80%, transparent 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full opacity-45 blur-3xl"
              style={{
                background: 'radial-gradient(circle, #A5E65A 0%, #1838E8 70%, transparent 100%)',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A] sm:text-sm">
                  10 · Start Today
                </p>
                <h2 className="type-h2 mt-3 text-white">
                  <TypewriterText
                    text="YOUR NEXT CUSTOMER COULD START HERE."
                    triggerOnView
                    speedMs={24}
                    cursorColorClass="bg-[#A5E65A]"
                  />
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                  Let&apos;s understand your business, find your audience and create something that
                  moves your business forward.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-8 py-3.5 text-sm font-extrabold uppercase tracking-wide text-[#101D35] transition-colors hover:bg-[#95d64a] whitespace-nowrap"
                >
                  <span>LET&apos;S TALK</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                  <span>{WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
