export const SITE_URL = 'https://supremefinal.vercel.app';
export const WHATSAPP_NUMBER_DISPLAY = '+91 9667173693';
export const WHATSAPP_NUMBER_RAW = '919667173693';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER_RAW}`;

export function buildWhatsAppUrl(text?: string): string {
  if (!text) {
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
      'Hello Supreme Ads, I would like to discuss marketing and lead generation for my business.'
    )}`;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;
}

export const IMAGES = {
  heroStudio: '/src/assets/images/hero_agency_studio_1796299911678.jpg',
  realEstate: '/src/assets/images/work_real_estate_luxury_1796299910629.jpg',
  weddingVenue: '/src/assets/images/work_wedding_venue_decor_1796299912455.jpg',
  privateTheatre: '/src/assets/images/work_private_theatre_lounge_1796299912665.jpg',
  d2cProduct: '/src/assets/images/work_d2c_skincare_product_1796299913632.jpg',
  b2bFacility: '/src/assets/images/work_b2b_industrial_facility_1796299915332.jpg',
} as const;

export const INDIAN_CITIES = [
  {
    name: 'Delhi',
    focus: 'Retail, weddings, banquets, healthcare clinics, and high-volume consumer services across South, West, and Central Delhi.',
  },
  {
    name: 'Gurugram',
    focus: 'Luxury residential real estate, Golf Course Road developments, B2B SaaS, and corporate enterprise lead generation.',
  },
  {
    name: 'Noida',
    focus: 'Expressway residential towers, commercial IT parks, coaching institutes, and regional D2C brands.',
  },
  {
    name: 'Mumbai',
    focus: 'Premium property launches, boutique D2C labels, financial advisory, and large-format corporate events.',
  },
  {
    name: 'Bengaluru',
    focus: 'B2B technology companies, D2C consumer brands, private theatres, and high-intent residential projects.',
  },
  {
    name: 'Hyderabad',
    focus: 'West Hyderabad real estate corridors, private celebration venues, hospitality, and healthcare growth.',
  },
  {
    name: 'Chennai',
    focus: 'Industrial B2B manufacturing, automotive suppliers, residential townships, and regional consumer brands.',
  },
  {
    name: 'Kolkata',
    focus: 'Heritage wedding venues, retail showrooms, education, and real estate developments.',
  },
  {
    name: 'Pune',
    focus: 'IT-corridor housing projects, manufacturing units, D2C startups, and hospitality experiences.',
  },
  {
    name: 'Ahmedabad',
    focus: 'Industrial B2B exporters, textile and D2C commerce, luxury plotting, and wedding destinations.',
  },
] as const;

export type WorkCategory =
  | 'Events & Entertainment'
  | 'Weddings'
  | 'Real Estate'
  | 'D2C & Product Brands'
  | 'Retail & Business Marketing';

export interface CaseStudyItem {
  id: string;
  clientLabel: string;
  title: string;
  industry: string;
  category: WorkCategory;
  cityContext: string;
  accentColor: string;
  image: string;
  imageAlt: string;
  visualNote: string;
  objective: string;
  strategy: string;
  workCompleted: string[];
  verifiedOutcomeNote: string;
  linkedServicePath: string;
  linkedServiceLabel: string;
}

export const SELECTED_WORK: CaseStudyItem[] = [
  {
    id: 'residential-real-estate-funnel',
    clientLabel: 'Illustrative Case Study · Residential Township Developer',
    title: 'Turning Property Clicks Into Qualified Weekend Site Visits',
    industry: 'Real Estate',
    category: 'Real Estate',
    cityContext: 'Gurugram & Noida Corridors',
    accentColor: '#1838E8',
    image: IMAGES.realEstate,
    imageAlt: 'Modern luxury residential apartment towers with landscaped courtyard at golden hour',
    visualNote: 'Architectural showcase visual representing Supreme Ads real estate campaign structure',
    objective:
      'Replace low-intent curiosity clicks with verified homebuyer enquiries and organized site-visit scheduling.',
    strategy:
      'Instead of running generic "Book Now" ads, creatives were split by buyer motivation—end-user families evaluating schools and commute reality versus investors reviewing possession timelines.',
    workCompleted: [
      'Meta Lead Ads with micro-market targeting and budget-qualifying questions',
      'Project-specific mobile landing page with floor-plan preview and WhatsApp trigger',
      'Direct enquiry sync into the sales pipeline with automatic rep assignment',
    ],
    verifiedOutcomeNote:
      'Campaign blueprint & full funnel deliverables deployed. Verified client figures are shared privately on request.',
    linkedServicePath: '/services/real-estate-marketing',
    linkedServiceLabel: 'Explore Real Estate Marketing',
  },
  {
    id: 'luxury-wedding-venue-bookings',
    clientLabel: 'Illustrative Case Study · Heritage Courtyard & Banquet Venue',
    title: 'Capturing High-Value Family Enquiries Ahead of Peak Wedding Dates',
    industry: 'Weddings & Hospitality',
    category: 'Weddings',
    cityContext: 'Delhi NCR & Destination Venues',
    accentColor: '#FF6548',
    image: IMAGES.weddingVenue,
    imageAlt: 'Upscale Indian wedding courtyard venue with white floral decor and warm evening lighting',
    visualNote: 'Hospitality venue visual representing Supreme Ads seasonal wedding lead generation',
    objective:
      'Generate serious wedding date enquiries well ahead of peak seasonal windows while screening guest capacity upfront.',
    strategy:
      'Wedding decisions involve both the couple and their parents. Campaigns paired evocative evening venue storytelling on Instagram Reels with clear guest-count and catering clarity for decision-makers.',
    workCompleted: [
      'Instagram Reels and carousel creatives showcasing ceremony capacity and evening ambience',
      'Qualification form capturing guest count, preferred month, and celebration format',
      'Instant WhatsApp brochure delivery paired with venue walkthrough follow-up tracking',
    ],
    verifiedOutcomeNote:
      'Full seasonal campaign system and WhatsApp qualification architecture documented.',
    linkedServicePath: '/services/wedding-lead-generation',
    linkedServiceLabel: 'Explore Wedding Lead Generation',
  },
  {
    id: 'private-theatre-slot-bookings',
    clientLabel: 'Illustrative Case Study · Multi-Room Private Screening Lounge',
    title: 'Driving Daily Birthday, Proposal & Celebration Slot Bookings',
    industry: 'Events & Entertainment',
    category: 'Events & Entertainment',
    cityContext: 'Bengaluru, Hyderabad & Delhi NCR',
    accentColor: '#8657E8',
    image: IMAGES.privateTheatre,
    imageAlt: 'Boutique luxury private theatre screening room with cream recliners and warm cove lighting',
    visualNote: 'Boutique lounge interior representing Supreme Ads private theatre slot campaigns',
    objective:
      'Build steady weekday and weekend slot bookings across intimate celebration rooms without relying solely on word of mouth.',
    strategy:
      'Separated ad creative hooks by celebration occasion—surprise birthdays, proposals, anniversaries, and friend-group screenings—so prospects saw their exact use case before tapping.',
    workCompleted: [
      'Hyper-local 8–12 km radius Meta campaigns segmented by celebration occasion',
      'Mobile-first package website highlighting room capacity, decor add-ons, and slot timing',
      'Streamlined WhatsApp booking confirmation reducing manual front-desk back-and-forth',
    ],
    verifiedOutcomeNote:
      'Hyper-local creative framework and booking flow implemented for multi-slot utilization.',
    linkedServicePath: '/services/private-theatre-marketing',
    linkedServiceLabel: 'Explore Private Theatre Marketing',
  },
  {
    id: 'd2c-skincare-launch-growth',
    clientLabel: 'Illustrative Case Study · Modern Indian Personal Care Brand',
    title: 'Problem-Solution Creative Engine & High-Trust Product Storefront',
    industry: 'D2C & E-commerce',
    category: 'D2C & Product Brands',
    cityContext: 'Pan-India Metro & Tier-1 Cities',
    accentColor: '#A5E65A',
    image: IMAGES.d2cProduct,
    imageAlt: 'Minimalist Indian D2C wellness and skincare glass dropper bottles on travertine stone',
    visualNote: 'Commercial studio visual representing Supreme Ads D2C launch architecture',
    objective:
      'Build sustainable customer acquisition for a skincare range while strengthening product-page trust and repeat orders.',
    strategy:
      'Indian D2C shoppers look for clear ingredient explanations and delivery transparency. Every ad hook and product page answered buyer hesitations plainly without exaggerated claims.',
    workCompleted: [
      'Structured Meta Advantage+ and problem-solution video creative testing matrix',
      'Clean mobile-first product pages highlighting ingredients, usage steps, and shipping clarity',
      'Post-purchase WhatsApp and CRM retention touchpoints for repeat replenishment',
    ],
    verifiedOutcomeNote:
      'Creative testing framework, storefront conversion overhaul, and retention workflow.',
    linkedServicePath: '/services/d2c-ecommerce',
    linkedServiceLabel: 'Explore D2C & E-commerce',
  },
  {
    id: 'b2b-industrial-demand-crm',
    clientLabel: 'Illustrative Case Study · Precision Engineering & Manufacturing Group',
    title: 'B2B RFQ Generation Connected Directly to a Structured Sales Pipeline',
    industry: 'B2B & Industrial Retail',
    category: 'Retail & Business Marketing',
    cityContext: 'Pune, Chennai & Ahmedabad Hubs',
    accentColor: '#1838E8',
    image: IMAGES.b2bFacility,
    imageAlt: 'Modern Indian B2B engineering headquarters and glass conference room overlooking precision facility',
    visualNote: 'Industrial workspace visual representing Supreme Ads B2B & CRM pipeline integration',
    objective:
      'Attract verified distributor, OEM, and institutional buyer enquiries while giving sales teams complete visibility over multi-week quote cycles.',
    strategy:
      'B2B deals take weeks of technical evaluation. Connecting enquiry forms directly into structured CRM stages ensured every serious buyer received specification sheets and timely callbacks.',
    workCompleted: [
      'B2B capability website featuring downloadable technical specifications and fast RFQ forms',
      'Targeted Meta campaigns reaching factory owners, architects, and procurement leads',
      'End-to-end CRM pipeline with stage tracking, quote reminders, and regional routing',
    ],
    verifiedOutcomeNote:
      'Complete corporate web build, B2B lead funnel, and CRM pipeline configuration.',
    linkedServicePath: '/services/b2b-marketing',
    linkedServiceLabel: 'Explore B2B Marketing',
  },
];

export const HEADER_NAV_LINKS = [
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Our Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
] as const;

export const FOOTER_GROUPS = [
  {
    heading: 'Performance & Ads',
    links: [
      { label: 'Meta Ads', path: '/services/meta-ads' },
      { label: 'Lead Generation', path: '/services/lead-generation' },
      { label: 'B2B Marketing', path: '/services/b2b-marketing' },
      { label: 'B2C Marketing', path: '/services/b2c-marketing' },
      { label: 'D2C & E-commerce', path: '/services/d2c-ecommerce' },
      { label: 'Product Launch', path: '/services/product-launch' },
    ],
  },
  {
    heading: 'Industry Specialists',
    links: [
      { label: 'Real Estate Marketing', path: '/services/real-estate-marketing' },
      { label: 'Event Marketing', path: '/services/event-marketing' },
      { label: 'Wedding Lead Generation', path: '/services/wedding-lead-generation' },
      { label: 'Private Theatre Marketing', path: '/services/private-theatre-marketing' },
      { label: 'All Industries', path: '/industries' },
    ],
  },
  {
    heading: 'Web, Brand & CRM',
    links: [
      { label: 'CRM & Sales Systems', path: '/services/crm-sales-automation' },
      { label: 'Lead Management', path: '/services/lead-management' },
      { label: 'Website Development', path: '/services/website-development' },
      { label: 'Social Media Management', path: '/services/social-media-management' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Home', path: '/' },
      { label: 'About Supreme Ads', path: '/about' },
      { label: 'All Services', path: '/services' },
      { label: 'Selected Work', path: '/work' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
] as const;
