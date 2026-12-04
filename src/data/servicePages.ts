import { IMAGES } from './siteData';

export interface ServicePageContent {
  slug: string;
  path: string;
  title: string;
  category: 'Performance Advertising' | 'Industry Verticals' | 'Brand & Web' | 'CRM & Sales Systems';
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  heroHeading: string;
  heroSummary: string;
  customerTruth: string;
  whoIsItFor: string[];
  whatWeDo: Array<{
    number: string;
    title: string;
    detail: string;
  }>;
  growthConnection: string;
  indianMarketNuance: string;
  image: string;
  imageAlt: string;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedPaths: string[];
  guideLink?: {
    label: string;
    description: string;
    path: string;
  };
}

export const SERVICE_PAGES: Record<string, ServicePageContent> = {
  'meta-ads': {
    slug: 'meta-ads',
    path: '/services/meta-ads',
    title: 'Meta Ads',
    category: 'Performance Advertising',
    seoTitle: 'Meta Ads Agency India — Affordable Facebook & Instagram Ads | Supreme Ads',
    seoDescription:
      'Facebook and Instagram advertising agency for Indian businesses. Structured Meta Ads management, small-budget creative testing, and conversion tracking built for real sales.',
    kicker: 'Facebook & Instagram Advertising Agency',
    heroHeading: 'Meta Ads built around how your customer actually buys.',
    heroSummary:
      'Running ads on Facebook and Instagram is easy. Reaching people who genuinely need what you sell—and turning their attention into enquiries or orders—requires deep customer understanding.',
    customerTruth:
      'Most Meta Ad budgets are wasted on broad, generic messaging that attracts curiosity clicks instead of serious buyers. We start by mapping what your buyer cares about before designing a single creative.',
    whoIsItFor: [
      'Small and growing businesses seeking affordable Facebook Ads management',
      'Real estate, wedding, and local hospitality brands needing city-specific reach',
      'D2C and e-commerce brands scaling catalog and product-page purchases',
      'B2B companies targeting business owners and procurement decision-makers',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Audience & Buying-Trigger Research',
        detail:
          'We study your existing customers, pricing comfort, and common objections to build ad hooks that speak directly to the right segment.',
      },
      {
        number: '02',
        title: 'Creative Direction & Low-Budget Testing',
        detail:
          'Structured production of static visuals, carousel explainers, and short-form Reels tested efficiently before scaling spend.',
      },
      {
        number: '03',
        title: 'Conversion Tracking & Pixel Setup',
        detail:
          'Clean Meta Pixel and Conversion API configuration so Meta learns from qualified enquiries and confirmed purchases—not accidental taps.',
      },
      {
        number: '04',
        title: 'Daily Optimization & Cost Control',
        detail:
          'Continuous creative rotation, audience refinement, and budget allocation toward campaigns that bring real sales conversations.',
      },
    ],
    growthConnection:
      'Every Meta Ad campaign we run connects smoothly to WhatsApp, high-converting landing pages, or your CRM so your team follows up within minutes.',
    indianMarketNuance:
      'Indian buyers evaluate trust quickly on mobile screens. Whether targeting Delhi NCR, Mumbai, Bengaluru, or Tier-2 hubs like Pune and Ahmedabad, clear pricing cues, honest visuals, and instant WhatsApp continuity consistently outperform flashy ad copy.',
    image: IMAGES.heroStudio,
    imageAlt: 'Meta Ads agency team planning Facebook and Instagram advertising strategy in India',
    faqs: [
      {
        question: 'Can small businesses start with low-budget Facebook advertising?',
        answer:
          'Yes. Instead of spreading a small budget thinly across too many campaigns, we focus on one clear offer, city catchment, and two or three creative angles so Meta gathers reliable learning without wasted spend.',
      },
      {
        question: 'Do you manage both Facebook and Instagram ads together?',
        answer:
          'Yes. We manage placements across Instagram Reels, Stories, Feeds, Facebook Feeds, and Click-to-WhatsApp ads from a unified Meta strategy based on where your buyers respond best.',
      },
      {
        question: 'Can Meta Ads work if my business sells high-ticket services?',
        answer:
          'Yes, provided the ad form or landing page pre-qualifies prospects with clear context on pricing, location, and scope, and connects into a disciplined follow-up system.',
      },
    ],
    relatedPaths: ['/services/lead-generation', '/services/d2c-ecommerce', '/services/crm-sales-automation'],
  },

  'lead-generation': {
    slug: 'lead-generation',
    path: '/services/lead-generation',
    title: 'Lead Generation',
    category: 'Performance Advertising',
    seoTitle: 'Affordable Lead Generation Agency India — Qualified Enquiries | Supreme Ads',
    seoDescription:
      'Affordable Facebook and Instagram lead generation services for small and local Indian businesses. Capture qualified customer enquiries with clear qualification and CRM follow-up.',
    kicker: 'Affordable Lead Generation & Enquiry Qualification',
    heroHeading: 'Stop chasing junk leads. Build a steady pipeline of serious buyers.',
    heroSummary:
      'A cheap click that never picks up the phone costs more than a qualified enquiry that converts. We build cost-efficient Facebook and Instagram lead generation systems for small, local, and growing Indian businesses.',
    customerTruth:
      'When an ad promises something vague, anyone taps it. When an ad explains who the service is for and asks thoughtful qualifying questions, your sales team speaks to people who actually want to buy.',
    whoIsItFor: [
      'Small and local businesses looking for consistent, qualified customer enquiries',
      'Real estate developers and channel partners seeking verified buyer calls',
      'Clinics, education institutes, and retail showrooms growing city demand',
      'B2B service providers and manufacturers seeking verified business enquiries',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Intent-First Ad Messaging',
        detail:
          'Clear ad copy that sets accurate expectations around location, service scope, and budget range before the user clicks.',
      },
      {
        number: '02',
        title: 'Custom Lead Forms & Landing Pages',
        detail:
          'Higher-intent Facebook and Instagram Instant Forms with qualifying questions or dedicated mobile landing pages.',
      },
      {
        number: '03',
        title: 'Click-to-WhatsApp & Instant Routing',
        detail:
          'Direct WhatsApp enquiry flows and automated acknowledgements so prospects engage while their interest is highest.',
      },
      {
        number: '04',
        title: 'Cost-Efficiency & Lead Quality Reviews',
        detail:
          'We evaluate enquiry quality—not vanity click volume—alongside your sales team every week to protect your ad spend.',
      },
    ],
    growthConnection:
      'Affordable lead generation only works when paired with Lead Management and fast follow-up. We connect every incoming enquiry straight to your sales pipeline.',
    indianMarketNuance:
      'Across Indian metro cities and regional hubs, buyers prefer quick WhatsApp confirmation before taking a phone call. Designing around that natural behaviour lifts contact rates and keeps acquisition cost practical.',
    image: IMAGES.heroStudio,
    imageAlt: 'Affordable lead generation specialists structuring customer enquiry funnels in India',
    faqs: [
      {
        question: 'Do you guarantee a fixed number of leads or a fixed cost per lead?',
        answer:
          'No honest agency can guarantee a fixed lead count or identical cost per lead across every city and niche, because auction competition, creative fatigue, and budget vary. We focus on transparent reporting, qualification filters, and improving your cost per qualified customer conversation.',
      },
      {
        question: 'How do you keep lead generation affordable for small or local businesses?',
        answer:
          'We tighten geographic radius targeting, cut broad non-buyer placements, use plain qualifying questions to filter out casual clicks, and connect enquiries to rapid WhatsApp follow-ups so fewer leads go cold.',
      },
      {
        question: 'Should we use Meta Instant Forms or a landing page?',
        answer:
          'Both work in different situations. Instant Forms with custom questions are effective for fast mobile enquiry flow, while landing pages work better when buyers need to review photos, packages, or project specs before enquiring.',
      },
    ],
    relatedPaths: ['/services/meta-ads', '/services/lead-management', '/services/crm-sales-automation'],
  },

  'real-estate-marketing': {
    slug: 'real-estate-marketing',
    path: '/services/real-estate-marketing',
    title: 'Real Estate Marketing',
    category: 'Industry Verticals',
    seoTitle: 'Real Estate Lead Generation Agency & Property Meta Ads India | Supreme Ads',
    seoDescription:
      'Property lead generation services for builders, developers, channel partners, and property dealers. Qualified residential and commercial real estate enquiries via Meta Ads and CRM.',
    kicker: 'Real Estate Project Marketing & Property Buyer Leads',
    heroHeading: 'Turn property interest into scheduled site visits and bookings.',
    heroSummary:
      'Property buyers do not decide overnight. We plan residential and commercial real estate Meta Ads campaigns that attract genuine homebuyers and investors, qualify location and budget upfront, and connect every lead to disciplined sales follow-up.',
    customerTruth:
      'A 3BHK family buyer in Gurugram or Pune asks very different questions than a commercial investor in Mumbai or Noida. Planning campaigns around buyer intent, project stage, and budget bracket brings stronger site-visit turnouts.',
    whoIsItFor: [
      'Residential builders, township developers, and villa projects',
      'Commercial real estate, SCO, retail, and office space developers',
      'Real estate channel partners, brokers, and property dealers',
      'Plotted developments and luxury launch marketing teams',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Project Campaign Planning & Micro-Market Targeting',
        detail:
          'We plan ad sets around project configuration, possession stage, and catchment corridors—separating local end-user families, office commuters, and investor or NRI pockets.',
      },
      {
        number: '02',
        title: 'Location & Budget-Aware Strategy',
        detail:
          'Location competitiveness and monthly ad budget dictate campaign structure. Tighter budgets focus on one flagship configuration and pin-code corridor before expanding to broader markets.',
      },
      {
        number: '03',
        title: 'Qualified Lead Forms, Project Pages & Follow-Up Sync',
        detail:
          'Pre-screening budget range, configuration preference, and timeline via custom Meta Lead Forms or RERA-clear project pages, then syncing every property enquiry directly into CRM follow-up stages.',
      },
      {
        number: '04',
        title: 'Evaluating Performance Beyond Cost Per Lead',
        detail:
          'We evaluate real estate Facebook and Instagram ads by contact rate, qualified buyer ratio, and scheduled site visits—not just raw form count.',
      },
    ],
    growthConnection:
      'Real estate sales teams lose bookings when weekend property enquiries wait until Monday afternoon. Connecting ads directly into CRM workflows improves response speed, reminder discipline, and site-visit conversions.',
    indianMarketNuance:
      'Whether marketing residential or commercial projects in Delhi NCR, Gurugram, Noida, Mumbai, Bengaluru, Hyderabad, or Pune, buyers respond to clear starting price slabs, commute reality, and builder credibility.',
    image: IMAGES.realEstate,
    imageAlt: 'Residential and commercial real estate project marketing in India',
    faqs: [
      {
        question: 'How do location and budget affect a real estate Meta Ads strategy?',
        answer:
          'High-competition hubs like Gurugram, Noida, and Mumbai typically carry higher ad auction costs than Tier-2 corridors. Matching your budget to the right radius and number of configurations ensures campaigns exit the learning phase cleanly.',
      },
      {
        question: 'Can channel partners and property dealers also use Facebook Ads for leads?',
        answer:
          'Yes. Channel partners and property dealers can attract exclusive project enquiries when ads state clear configuration details, possession status, and location corridors alongside qualifying budget questions.',
      },
      {
        question: 'How should real estate teams evaluate property lead generation performance?',
        answer:
          'Track three layers together: ad cost per enquiry, percentage of buyers reachable with matching budgets, and actual weekend site visits scheduled or completed.',
      },
    ],
    relatedPaths: ['/services/lead-generation', '/services/crm-sales-automation', '/services/website-development'],
    guideLink: {
      label: 'Read Guide: Property Portals vs Facebook & Instagram Ads',
      description:
        'An independent comparison of buyer intent, shared vs exclusive property leads, and cost structure across 99acres, Magicbricks, and Meta Ads.',
      path: '/insights/property-portals-vs-facebook-instagram-ads',
    },
  },

  'event-marketing': {
    slug: 'event-marketing',
    path: '/services/event-marketing',
    title: 'Event Marketing',
    category: 'Industry Verticals',
    seoTitle: 'Event Marketing Agency India — Event Booking & Ticket Enquiries | Supreme Ads',
    seoDescription:
      'Event marketing agency helping expos, conferences, concerts, and corporate events generate attendee registrations, ticket sales, and exhibitor booking enquiries across India.',
    kicker: 'Ticket Sales, Registrations & Exhibitor Enquiries',
    heroHeading: 'Build momentum and fill every seat before event day arrives.',
    heroSummary:
      'Events have fixed dates and zero room for delayed results. We run time-bound, city-targeted campaigns that drive early-bird registrations, sponsor enquiries, and strong on-ground turnout.',
    customerTruth:
      'People book events when they clearly understand what happens in the room, who else is attending, and why booking early matters.',
    whoIsItFor: [
      'Trade expos, B2B summits, and industry conferences',
      'Live music, comedy, and cultural festivals',
      'Real estate, education, and lifestyle exhibitions',
      'Corporate workshops and brand pop-up experiences',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Phased Launch & Early-Bird Funnels',
        detail:
          'Pacing ad spend from announcement awareness to early-bird urgency and final-week city reminders.',
      },
      {
        number: '02',
        title: 'Exhibitor & Sponsor Lead Campaigns',
        detail:
          'Dedicated B2B campaigns attracting stall bookings, brand partners, and corporate delegations.',
      },
      {
        number: '03',
        title: 'Fast Mobile Event Pages',
        detail:
          'Clear schedule, speaker or artist lineup, venue directions, and friction-free ticket or pass registration.',
      },
      {
        number: '04',
        title: 'Attendee Reminder Flows',
        detail:
          'Automated WhatsApp and registration confirmations to keep show-up rates high on the day of the event.',
      },
    ],
    growthConnection:
      'Combine Meta Ads with Website Development and automated WhatsApp follow-ups so registrants actually show up at the venue.',
    indianMarketNuance:
      'In cities like Delhi, Mumbai, Bengaluru, Hyderabad, and Chennai, weekend plans are heavily group-driven. Social proof creatives and clear venue/parking info significantly lift conversions.',
    image: IMAGES.weddingVenue,
    imageAlt: 'Upscale illuminated outdoor event courtyard ready for evening gathering',
    faqs: [
      {
        question: 'How early should we start marketing an upcoming event?',
        answer:
          'For B2B expos and conferences, 6 to 10 weeks prior works best for exhibitor and delegate pipelines. For consumer shows and workshops, 3 to 5 weeks of focused city bursts is ideal.',
      },
      {
        question: 'Can you run separate campaigns for ticket buyers and stall exhibitors?',
        answer:
          'Yes. We separate B2B exhibitor lead generation from consumer ticket sales so each audience sees relevant messaging and landing pages.',
      },
    ],
    relatedPaths: ['/services/meta-ads', '/services/product-launch', '/services/website-development'],
  },

  'wedding-lead-generation': {
    slug: 'wedding-lead-generation',
    path: '/services/wedding-lead-generation',
    title: 'Wedding Lead Generation',
    category: 'Industry Verticals',
    seoTitle: 'Wedding Marketing Agency & Venue Lead Generation India | Supreme Ads',
    seoDescription:
      'Dedicated wedding marketing agency for banquet halls, resorts, planners, and bridal brands. Capture qualified wedding venue and celebration booking enquiries across India.',
    kicker: 'Venues, Planners, Decor & Bridal Brands',
    heroHeading: 'Reach families actively planning their wedding dates.',
    heroSummary:
      'Wedding businesses rely on seasonal booking windows and high-trust conversations. We help venues, planners, and wedding specialists capture qualified family enquiries well before dates fill up.',
    customerTruth:
      'In Indian weddings, the couple discovers inspiration on Instagram while parents evaluate venue capacity, hospitality, and budget credibility. Your marketing must reassure both.',
    whoIsItFor: [
      'Luxury banquet halls, farmhouses, and heritage wedding resorts',
      'Full-service wedding planners and destination hospitality teams',
      'Wedding decor, photography, and bridal couture studios',
      'Premium catering and bespoke gifting brands',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Seasonal Calendar Targeting',
        detail:
          'Campaigns timed ahead of peak winter and summer wedding seasons to lock in advance venue visits and retainer bookings.',
      },
      {
        number: '02',
        title: 'Reels & Visual Portfolio Ads',
        detail:
          'Showcasing real mandaps, lighting, guest hospitality, and event scale with authentic venue storytelling.',
      },
      {
        number: '03',
        title: 'Budget & Guest-Count Qualification',
        detail:
          'Smart enquiry forms capturing preferred wedding dates, guest count, and event type so managers focus on viable bookings.',
      },
      {
        number: '04',
        title: 'Venue Visit & CRM Tracking',
        detail:
          'WhatsApp brochure automation and follow-up pipelines so every family enquiry turns into a scheduled walkthrough.',
      },
    ],
    growthConnection:
      'Pair Wedding Lead Generation with Social Media Management and CRM follow-ups so prospective families trust your brand from first reel to venue tour.',
    indianMarketNuance:
      'Demand patterns differ sharply across Delhi NCR farmhouses, Udaipur/Jaipur destination resorts, Mumbai banquet halls, and South Indian convention centres. We tailor targeting to your exact catchment.',
    image: IMAGES.weddingVenue,
    imageAlt: 'Indian luxury wedding venue courtyard with white floral mandap and evening lighting',
    faqs: [
      {
        question: 'How do you avoid enquiries from couples with budgets far below our venue minimum?',
        answer:
          'We include transparent guest-capacity or starting-package context in the creative and add mandatory guest count and date questions inside the enquiry flow.',
      },
      {
        question: 'Can you help fill off-season or weekday wedding and sangeet dates?',
        answer:
          'Yes. We build targeted micro-campaigns around intimate celebrations, pre-wedding functions, and corporate/family milestones during non-peak calendar windows.',
      },
    ],
    relatedPaths: ['/services/event-marketing', '/services/social-media-management', '/services/crm-sales-automation'],
  },

  'private-theatre-marketing': {
    slug: 'private-theatre-marketing',
    path: '/services/private-theatre-marketing',
    title: 'Private Theatre Marketing',
    category: 'Industry Verticals',
    seoTitle: 'Private Theatre Marketing Agency India — Daily Slot Bookings | Supreme Ads',
    seoDescription:
      'Increase weekday and weekend slot occupancy for private theatre and celebration lounge brands across India with hyper-local Meta Ads and booking funnels.',
    kicker: 'Birthday, Proposal & Celebration Slot Bookings',
    heroHeading: 'Keep your celebration slots booked across weekdays and weekends.',
    heroSummary:
      'Private theatre lounges depend on steady local discovery and high slot utilization. We help private theatre owners drive daily bookings for birthdays, anniversaries, proposals, and private screenings.',
    customerTruth:
      'Most customers do not search for "private theatre" every day—they discover the experience while planning a partner’s birthday, proposal, or anniversary on Instagram.',
    whoIsItFor: [
      'Single-screen and multi-room private theatre lounges',
      'Boutique celebration cafés and rooftop screening spaces',
      'Multi-city private screening franchises expanding to new neighbourhoods',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Occasion-Based Creative Strategy',
        detail:
          'Separate video and carousel ads tailored for surprise birthdays, romantic proposals, anniversaries, and friend-group nights.',
      },
      {
        number: '02',
        title: 'Hyper-Local Catchment Targeting',
        detail:
          'Focused radius campaigns around young professionals, college hubs, and high-density residential zones near each outlet.',
      },
      {
        number: '03',
        title: 'Friction-Free Slot Booking Pages',
        detail:
          'Fast mobile websites clearly showing room photos, seating capacity, decor add-ons, and real-time WhatsApp or booking checkout.',
      },
      {
        number: '04',
        title: 'Weekday Occupancy Campaigns',
        detail:
          'Targeted offers and messaging designed to lift Tuesday–Thursday daytime slots alongside sold-out weekends.',
      },
    ],
    growthConnection:
      'Combining Meta Ads with a fast booking website and automated WhatsApp slot reminders cuts front-desk workload while increasing repeat referrals.',
    indianMarketNuance:
      'Private theatres have grown rapidly in Hyderabad, Bengaluru, Delhi NCR, Pune, and Ahmedabad. Standing out requires real room photography, transparent decor pricing, and zero confusion during booking.',
    image: IMAGES.privateTheatre,
    imageAlt: 'Luxury boutique private theatre screening lounge with warm lighting and cream recliners',
    faqs: [
      {
        question: 'How far around our private theatre location should we run ads?',
        answer:
          'Typically an 8 to 15 km radius works best depending on city traffic patterns, with tighter targeting for dense metro neighbourhoods.',
      },
      {
        question: 'Should bookings go to WhatsApp or a website checkout?',
        answer:
          'A clean mobile website that displays room packages and slots—paired with a direct WhatsApp option for custom decor requests—usually gives the highest booking completion rate.',
      },
    ],
    relatedPaths: ['/services/meta-ads', '/services/website-development', '/services/lead-management'],
  },

  'b2b-marketing': {
    slug: 'b2b-marketing',
    path: '/services/b2b-marketing',
    title: 'B2B Marketing',
    category: 'Performance Advertising',
    seoTitle: 'B2B Lead Generation Agency India — Industrial & Enterprise Leads | Supreme Ads',
    seoDescription:
      'B2B lead generation agency for Indian manufacturers, OEMs, SaaS, and corporate service firms. Generate qualified business enquiries supported by CRM pipeline tracking.',
    kicker: 'Enterprise, Industrial & Distributor Growth',
    heroHeading: 'Reach decision-makers and build a predictable B2B pipeline.',
    heroSummary:
      'B2B buyers research carefully before requesting a quote. We help manufacturers, SaaS firms, consultants, and wholesale suppliers attract serious business enquiries and manage longer sales cycles.',
    customerTruth:
      'Procurement heads and business owners ignore hype. They respond to clear product specifications, reliability proof, industry application, and fast technical follow-up.',
    whoIsItFor: [
      'Industrial manufacturers, OEMs, and machinery suppliers',
      'B2B SaaS, IT services, and enterprise consultancies',
      'Commercial interiors, solar, logistics, and packaging firms',
      'Wholesale and dealership expansion brands',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Decision-Maker Positioning',
        detail:
          'Messaging centered on operational ROI, capacity, compliance, and turnaround speed rather than generic marketing slogans.',
      },
      {
        number: '02',
        title: 'Targeted Lead & Catalog Funnels',
        detail:
          'Campaigns capturing company name, role, requirement volume, and city before routing to regional sales reps.',
      },
      {
        number: '03',
        title: 'B2B Credibility Websites',
        detail:
          'Clean corporate websites with structured capability pages, spec downloads, and instant RFQ forms.',
      },
      {
        number: '04',
        title: 'CRM Deal-Stage Management',
        detail:
          'Structured CRM pipelines tracking every quote from initial enquiry to sample dispatch and final contract.',
      },
    ],
    growthConnection:
      'B2B enquiries are too valuable to leave in spreadsheets. We pair lead generation directly with CRM tracking and automated sales follow-up reminders.',
    indianMarketNuance:
      'Whether targeting industrial belts in Pune, Chennai, Ahmedabad, and Noida or corporate buyers in Mumbai and Bengaluru, combining clear digital brochures with rapid WhatsApp and phone response wins trust.',
    image: IMAGES.b2bFacility,
    imageAlt: 'Modern Indian B2B manufacturing and corporate engineering headquarters',
    faqs: [
      {
        question: 'Do Meta Ads actually work for B2B businesses in India?',
        answer:
          'Yes. Indian SME owners, factory directors, architects, and procurement managers spend significant time on Instagram and Facebook daily. When creatives address specific business problems and qualify company details, Meta delivers strong B2B enquiries.',
      },
      {
        question: 'How do you filter out job seekers or unrelated consumer clicks?',
        answer:
          'We exclude consumer-only phrasing, state minimum order or business criteria in the creative, and require company name and business requirement fields in the enquiry form.',
      },
    ],
    relatedPaths: ['/services/crm-sales-automation', '/services/lead-management', '/services/website-development'],
  },

  'b2c-marketing': {
    slug: 'b2c-marketing',
    path: '/services/b2c-marketing',
    title: 'B2C Marketing',
    category: 'Performance Advertising',
    seoTitle: 'Retail Marketing Agency & Showroom Lead Generation India | Supreme Ads',
    seoDescription:
      'Retail store marketing, showroom lead generation, and local B2C customer acquisition for clinics, jewellery, furniture, education, and consumer businesses in India.',
    kicker: 'Retail Store Marketing, Showroom Footfall & Local B2C Growth',
    heroHeading: 'Connect with local customers ready to visit, book, or enquire today.',
    heroSummary:
      'Consumer businesses grow when people in their city immediately understand what you offer and why they should choose you over nearby alternatives. We build consistent demand for clinics, retail, education, and consumer services.',
    customerTruth:
      'Local consumers compare proximity, trust, and clarity within seconds on their phone. Clear visuals and effortless booking turn neighbourhood interest into paying customers.',
    whoIsItFor: [
      'Dental, skin, wellness, and speciality healthcare clinics',
      'Retail showrooms, jewellery, furniture, and lifestyle stores',
      'Coaching centres, skill academies, and preschools',
      'Home services, fitness studios, and hospitality brands',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'City & Neighbourhood Ad Campaigns',
        detail:
          'Pin-code and radius targeting around your showroom, clinic, or service area to maximize relevant local reach.',
      },
      {
        number: '02',
        title: 'WhatsApp & Appointment Funnels',
        detail:
          'Direct Click-to-WhatsApp and simple appointment pages designed for rapid mobile completion.',
      },
      {
        number: '03',
        title: 'Authentic Visual Storytelling',
        detail:
          'Real showroom, specialist, and customer-experience photography and short videos that build instant familiarity.',
      },
      {
        number: '04',
        title: 'Front-Desk Lead Tracking',
        detail:
          'Simple CRM or lead-management sheets so reception and counselling teams never miss a callback.',
      },
    ],
    growthConnection:
      'B2C campaigns thrive when ads, website clarity, and reception follow-up operate together as one smooth customer journey.',
    indianMarketNuance:
      'Across Delhi, Mumbai, Kolkata, Chennai, and growing Tier-2 cities, bilingual clarity and real photos of your premises consistently outperform stock visuals.',
    image: IMAGES.heroStudio,
    imageAlt: 'Consumer brand growth strategists planning local B2C marketing campaigns',
    faqs: [
      {
        question: 'Can B2C campaigns drive walk-in showroom visits as well as phone enquiries?',
        answer:
          'Yes. We combine local awareness creatives with WhatsApp map directions, appointment slots, and store-visit offers tailored to your catchment.',
      },
      {
        question: 'How do you measure success for local B2C businesses?',
        answer:
          'Beyond ad clicks, we track qualified WhatsApp conversations, booked appointments, and showroom visits logged inside your lead tracker.',
      },
    ],
    relatedPaths: ['/services/meta-ads', '/services/social-media-management', '/services/lead-management'],
  },

  'd2c-ecommerce': {
    slug: 'd2c-ecommerce',
    path: '/services/d2c-ecommerce',
    title: 'D2C & E-commerce',
    category: 'Performance Advertising',
    seoTitle: 'D2C Marketing Agency & Ecommerce Meta Ads India | Supreme Ads',
    seoDescription:
      'D2C marketing agency scaling online stores with ecommerce Meta Ads, creative testing, mobile storefront conversion clarity, and repeat-purchase CRM flows across India.',
    kicker: 'Online Store Growth, ROAS & Customer Retention',
    heroHeading: 'Build profitable D2C acquisition that goes beyond one-time discounts.',
    heroSummary:
      'Growing an online consumer brand in India takes more than boosting product posts. We align creative hooks, product-page clarity, and retention systems so customer acquisition stays sustainable.',
    customerTruth:
      'Indian online shoppers hesitate when product benefits feel unclear or delivery trust looks weak. Solving those doubts on the ad and product page lifts both conversion rate and prepaid share.',
    whoIsItFor: [
      'Skincare, wellness, and personal care D2C brands',
      'Apparel, footwear, accessories, and home-decor stores',
      'Food, beverage, and nutrition consumer brands',
      'Emerging Indian brands moving from marketplaces to their own website',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Creative Testing & Hook Angles',
        detail:
          'Systematic testing of founder stories, product demos, comparison visuals, and customer problem hooks.',
      },
      {
        number: '02',
        title: 'Full-Funnel Meta Shopping & Advantage+',
        detail:
          'Balanced prospecting and catalog retargeting structured around margin, average order value, and bestsellers.',
      },
      {
        number: '03',
        title: 'Storefront & Product Page Optimization',
        detail:
          'Improving mobile speed, clear sizing or ingredient details, and checkout trust cues to turn more clicks into orders.',
      },
      {
        number: '04',
        title: 'Repeat Purchase & Retention Systems',
        detail:
          'Post-purchase WhatsApp and CRM touchpoints that turn first-time buyers into repeat customers.',
      },
    ],
    growthConnection:
      'Better product pages lower ad costs. We coordinate Meta Ads with Website Development and CRM retention so acquisition compounds.',
    indianMarketNuance:
      'Tier-1 metros and Tier-2/3 cities behave differently on prepaid versus Cash on Delivery. We segment creatives and landing experiences to support healthy unit economics.',
    image: IMAGES.d2cProduct,
    imageAlt: 'Studio product photography of modern Indian D2C skincare bottles on travertine stone',
    faqs: [
      {
        question: 'Can you work with Shopify or WooCommerce D2C stores?',
        answer:
          'Yes. We work across Shopify, WooCommerce, and custom headless storefronts, including clean Meta Pixel, Conversion API, and catalog feed setup.',
      },
      {
        question: 'Why do D2C ad accounts stop performing after a few weeks?',
        answer:
          'Usually because creative fatigue sets in or the landing page fails to convert cold traffic. A steady weekly creative testing pipeline keeps acquisition healthy.',
      },
    ],
    relatedPaths: ['/services/product-launch', '/services/meta-ads', '/services/website-development'],
  },

  'product-launch': {
    slug: 'product-launch',
    path: '/services/product-launch',
    title: 'Product Launch',
    category: 'Performance Advertising',
    seoTitle: 'Product Launch Marketing Agency India | Supreme Ads',
    seoDescription:
      'Launch new products, collections, and services across India with structured pre-launch demand, launch-week Meta Ads, and conversion landing pages.',
    kicker: 'Pre-Launch Waitlists & Go-To-Market Campaigns',
    heroHeading: 'Launch your new product to an audience already waiting to buy.',
    heroSummary:
      'A strong launch starts weeks before day one. We plan pre-launch storytelling, waitlist capture, launch-week ad bursts, and follow-up flows so new products gain traction fast.',
    customerTruth:
      'Customers do not care that a product is new—they care what problem it solves for them today. Clear positioning beats loud launch announcements.',
    whoIsItFor: [
      'D2C brands introducing new SKUs or seasonal collections',
      'Real estate developers unveiling new towers or phases',
      'B2B companies rolling out new machinery, software, or service lines',
      'Consumer brands entering new Indian cities',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Pre-Launch Positioning & Teasers',
        detail:
          'Defining the core buyer benefit and building warm audience pools before launch day arrives.',
      },
      {
        number: '02',
        title: 'Early-Access Waitlist Capture',
        detail:
          'Focused waitlist landing pages and WhatsApp signups to create immediate launch-day orders or enquiries.',
      },
      {
        number: '03',
        title: 'Launch-Week Paid Media Rollout',
        detail:
          'Coordinated Meta Ads across awareness, social proof, and direct conversion formats.',
      },
      {
        number: '04',
        title: 'Post-Launch Feedback & Scaling',
        detail:
          'Analysing early buyer questions to refine messaging and double down on winning creative angles.',
      },
    ],
    growthConnection:
      'Every product launch integrates creative storytelling, a dedicated launch page, and instant CRM or checkout tracking.',
    indianMarketNuance:
      'Timing launches around Indian festive calendars, wedding seasons, or regional buying cycles makes ad spend significantly more efficient.',
    image: IMAGES.d2cProduct,
    imageAlt: 'Commercial product launch photography on minimalist travertine pedestal',
    faqs: [
      {
        question: 'How much lead time is ideal for a product launch campaign?',
        answer:
          'We recommend starting strategy, landing page build, and creative production 4 to 6 weeks before your target launch date.',
      },
      {
        question: 'Do you handle both the launch landing page and the ads?',
        answer:
          'Yes. Keeping creative messaging, landing page flow, and ad tracking under one team prevents disconnects on launch day.',
      },
    ],
    relatedPaths: ['/services/d2c-ecommerce', '/services/meta-ads', '/services/social-media-management'],
  },

  'social-media-management': {
    slug: 'social-media-management',
    path: '/services/social-media-management',
    title: 'Social Media Management',
    category: 'Brand & Web',
    seoTitle: 'Social Media Management Agency India — Content & Brand Trust | Supreme Ads',
    seoDescription:
      'Consistent, business-focused social media management for Indian brands. Build customer trust on Instagram, Facebook, and LinkedIn without fluff.',
    kicker: 'Content Strategy, Reels & Brand Credibility',
    heroHeading: 'Social media that builds trust before a customer ever messages you.',
    heroSummary:
      'When someone sees your ad or hears about your company, the first thing they check is your Instagram or LinkedIn profile. We make sure your social presence looks credible, clear, and customer-focused.',
    customerTruth:
      'Random festival posts and generic quotes do not build buyer confidence. Content that answers real customer questions and shows real work turns profile visitors into enquiries.',
    whoIsItFor: [
      'Founders and growing brands building consistent market authority',
      'Real estate, hospitality, wedding, and private theatre venues',
      'D2C lifestyle brands needing cohesive visual grids and Reels',
      'B2B firms strengthening LinkedIn and corporate credibility',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Content Pillars Based on Buyer Questions',
        detail:
          'Monthly calendars structured around product education, behind-the-scenes proof, and common customer doubts.',
      },
      {
        number: '02',
        title: 'Short-Form Video & Carousel Direction',
        detail:
          'Clean editorial design and practical reel scripts that reflect your brand’s actual tone and standards.',
      },
      {
        number: '03',
        title: 'Consistent Publishing & Profile Hygiene',
        detail:
          'Cohesive highlights, clear bio CTAs, and active coordination with ongoing paid campaigns.',
      },
      {
        number: '04',
        title: 'Organic-to-Paid Alignment',
        detail:
          'Identifying top-performing organic posts and turning proven customer messages into Meta Ads.',
      },
    ],
    growthConnection:
      'Strong organic social media lowers buyer hesitation when prospects click your paid ads or visit your website.',
    indianMarketNuance:
      'Indian customers frequently evaluate brand legitimacy through Instagram Reels and highlights before sharing their phone number or making an advance booking.',
    image: IMAGES.heroStudio,
    imageAlt: 'Creative agency studio planning brand content and social media calendars',
    faqs: [
      {
        question: 'How is Supreme Ads different from typical social media agencies?',
        answer:
          'We do not post filler graphics just to keep a grid busy. Every content piece is planned alongside your customer profile and paid acquisition goals so your profile actively supports conversions.',
      },
      {
        question: 'Do you coordinate social media with our Meta Ads campaigns?',
        answer:
          'Yes. Organic profile trust and paid creative performance reinforce each other directly.',
      },
    ],
    relatedPaths: ['/services/meta-ads', '/services/wedding-lead-generation', '/services/website-development'],
  },

  'crm-sales-automation': {
    slug: 'crm-sales-automation',
    path: '/services/crm-sales-automation',
    title: 'CRM & Sales Automation',
    category: 'CRM & Sales Systems',
    seoTitle: 'CRM & Lead Follow-Up Systems, Pipeline & Automation India | Supreme Ads',
    seoDescription:
      'CRM, sales pipeline management, and marketing automation for Indian businesses. Connect ads and WhatsApp into organized follow-up workflows that convert leads into customers.',
    kicker: 'Pipeline Architecture & Automated Follow-Ups',
    heroHeading: 'Don’t just generate leads. Build the system that closes them.',
    heroSummary:
      'Most businesses do not have a lead shortage—they have a follow-up gap. We design CRM and sales automation systems that capture every enquiry, assign ownership, and keep follow-ups moving.',
    customerTruth:
      'A prospect who enquires at 8 PM expects an instant response—not a call three days later when they have already spoken to two competitors.',
    whoIsItFor: [
      'Sales teams managing enquiries across Excel sheets or scattered WhatsApp chats',
      'Real estate, B2B, clinic, and education businesses with multi-step follow-ups',
      'Founders who want clear daily visibility into pipeline stages and team accountability',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Sales Process Mapping',
        detail:
          'Designing clear pipeline stages tailored to how your team actually qualifies, pitches, visits, and closes deals.',
      },
      {
        number: '02',
        title: 'Ad-to-CRM Real-Time Sync',
        detail:
          'Connecting Meta Lead Ads, website forms, and WhatsApp enquiries directly into your CRM with zero manual CSV downloads.',
      },
      {
        number: '03',
        title: 'Automated Follow-Up & Task Triggers',
        detail:
          'Instant WhatsApp welcome messages, sales rep alerts, and automated reminders for scheduled callbacks or site visits.',
      },
      {
        number: '04',
        title: 'Conversion Reporting & Source Tracking',
        detail:
          'Tracking which ad campaign and creative actually produced closed revenue—not just raw clicks.',
      },
    ],
    growthConnection:
      'CRM & Sales Automation is the second half of performance marketing: turning paid enquiries into measurable business revenue.',
    indianMarketNuance:
      'Indian sales teams rely heavily on phone calls and WhatsApp. Our automations respect how reps actually work on the ground while keeping leadership visibility clean.',
    image: IMAGES.b2bFacility,
    imageAlt: 'Business leadership reviewing sales pipeline and CRM processes in glass meeting room',
    faqs: [
      {
        question: 'Can you set up CRM automation even if we only have a 3 to 5 person sales team?',
        answer:
          'Yes. Small and mid-sized teams actually benefit the most because automation eliminates missed callbacks and manual data entry.',
      },
      {
        question: 'Which CRMs do you integrate with?',
        answer:
          'We configure custom sales pipelines, integrate Meta Ads and websites with WhatsApp Business workflows, and connect your existing sales tools seamlessly.',
      },
    ],
    relatedPaths: ['/services/lead-management', '/services/lead-generation', '/services/website-development'],
  },

  'lead-management': {
    slug: 'lead-management',
    path: '/services/lead-management',
    title: 'Lead Management',
    category: 'CRM & Sales Systems',
    seoTitle: 'Lead Management Services — Convert Business Leads Into Customers | Supreme Ads',
    seoDescription:
      'Structured lead management services to organize enquiries, accelerate first response, improve sales follow-ups, and convert leads into customers across India.',
    kicker: 'Speed-to-Lead, Qualification & Follow-Up Hygiene',
    heroHeading: 'Every enquiry tracked. Every follow-up accounted for.',
    heroSummary:
      'Spending money on ads while leads sit unread in an inbox or spreadsheet is the fastest way to lose growth. We build clear lead management systems so zero enquiries slip through the cracks.',
    customerTruth:
      'Responding within the first 5 minutes dramatically increases the chance of speaking to a prospect while they still remember your offer.',
    whoIsItFor: [
      'Growing teams receiving enquiries from Meta Ads, Google, website forms, and WhatsApp',
      'Businesses struggling with uncontacted leads or inconsistent follow-up notes',
      'Multi-location brands distributing enquiries across city teams',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Centralized Lead Inbox',
        detail:
          'Consolidating enquiries from ads, website forms, and WhatsApp into one structured view with duplicate detection.',
      },
      {
        number: '02',
        title: 'Status & Disposition Standards',
        detail:
          'Clear status tags (New, Contacted, Qualified, Site Visit/Demo, Proposal Sent, Won, Lost) so nothing stays ambiguous.',
      },
      {
        number: '03',
        title: 'Speed-to-Lead Alerts & Templates',
        detail:
          'Instant notifications and pre-approved WhatsApp intro messages so prospects receive immediate confirmation.',
      },
      {
        number: '04',
        title: 'Weekly Leakage & Conversion Audits',
        detail:
          'Reviewing uncontacted enquiries and drop-off reasons to continuously improve team conversion.',
      },
    ],
    growthConnection:
      'Good lead management protects every rupee you spend on Meta Ads and website traffic.',
    indianMarketNuance:
      'With buyers juggling multiple tabs and WhatsApp chats, structured lead management turns chaotic daily enquiries into calm, repeatable sales execution.',
    image: IMAGES.heroStudio,
    imageAlt: 'Agency strategists structuring customer enquiry workflows in bright studio',
    faqs: [
      {
        question: 'What is the difference between Lead Generation and Lead Management?',
        answer:
          'Lead Generation brings potential customer enquiries through ads and websites. Lead Management organizes how quickly and systematically your team responds, qualifies, and follows up until the sale closes.',
      },
      {
        question: 'Do we need expensive enterprise software to fix lead management?',
        answer:
          'No. Depending on your team size, we set up a streamlined CRM workflow or a clean lightweight pipeline matched to your daily enquiry volume.',
      },
    ],
    relatedPaths: ['/services/crm-sales-automation', '/services/lead-generation', '/services/meta-ads'],
  },

  'website-development': {
    slug: 'website-development',
    path: '/services/website-development',
    title: 'Website Development',
    category: 'Brand & Web',
    seoTitle: 'Website Development & Conversion Landing Pages India | Supreme Ads',
    seoDescription:
      'Fast, mobile-first business websites and high-converting landing pages designed for Indian businesses. Built for clarity, Core Web Vitals, SEO, and lead capture.',
    kicker: 'Fast Business Websites & Conversion Landing Pages',
    heroHeading: 'Websites built to explain your value clearly and convert mobile visitors.',
    heroSummary:
      'Your website is where serious buyers decide whether to trust you. We design and develop clean, fast-loading websites and landing pages engineered around customer clarity, mobile speed, and enquiry conversion.',
    customerTruth:
      'Most Indian visitors open your website on a smartphone over mobile data. If it loads slowly, looks cluttered, or hides how to contact you, they leave before reading a word.',
    whoIsItFor: [
      'Businesses upgrading an outdated or slow website before scaling ads',
      'Real estate, hospitality, and event brands needing project-specific landing pages',
      'B2B companies requiring clear service and capability presentation',
      'D2C brands improving product storytelling and checkout trust',
    ],
    whatWeDo: [
      {
        number: '01',
        title: 'Conversion-First Copy & Structure',
        detail:
          'Structuring every page around customer questions, plain-English benefits, visual proof, and clear next steps.',
      },
      {
        number: '02',
        title: 'Mobile-First UI & Performance Engineering',
        detail:
          'Clean React, Next.js, or modern web architecture tuned for fast Core Web Vitals, zero layout shift, and crisp typography.',
      },
      {
        number: '03',
        title: 'SEO, Schema & Analytics Readiness',
        detail:
          'Proper heading hierarchy, unique page metadata, XML sitemaps, structured data, and Meta/Google tracking integration.',
      },
      {
        number: '04',
        title: 'WhatsApp & CRM Form Integration',
        detail:
          'Validated enquiry forms and direct WhatsApp triggers wired straight into your CRM or lead management flow.',
      },
    ],
    growthConnection:
      'Sending paid ad traffic to a slow or confusing website wastes budget. Our websites are engineered specifically to maximize return from your ads and organic search.',
    indianMarketNuance:
      'We design for real Indian mobile usage—360px to 390px viewports, clean visual contrast, direct WhatsApp access, and simple English that every business buyer understands.',
    image: IMAGES.heroStudio,
    imageAlt: 'Modern digital studio workspace building high-performance business websites',
    faqs: [
      {
        question: 'Do you build both full company websites and campaign landing pages?',
        answer:
          'Yes. We build multi-page SEO-ready corporate websites as well as dedicated high-speed landing pages tailored for specific Meta Ads campaigns.',
      },
      {
        question: 'Will our new website connect directly to WhatsApp and our CRM?',
        answer:
          'Yes. Every website we build includes validated lead forms connected to your CRM along with clean WhatsApp enquiry routing.',
      },
    ],
    relatedPaths: ['/services/meta-ads', '/services/lead-generation', '/services/crm-sales-automation'],
  },
};

export const SERVICE_LIST = Object.values(SERVICE_PAGES);
