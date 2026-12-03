import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import MediaFrame from '../components/MediaFrame';
import RevealSection from '../components/RevealSection';
import TypewriterText from '../components/TypewriterText';
import { IMAGES, SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

export default function AboutPage() {
  return (
    <>
      <PageSEO
        title="About Supreme Ads — We Know Your Customer"
        description="Supreme Ads is a creative performance partner helping Indian businesses understand their audience, build stronger campaigns, generate enquiries, and manage sales."
        path="/about"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Supreme Ads',
          url: `${SITE_URL}/about`,
          description:
            'Supreme Ads helps businesses understand their audience, create effective campaigns, generate quality enquiries, and manage the sales process.',
        }}
      />

      <section className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              About Supreme Ads
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="WE DON'T JUST RUN ADS."
                speedMs={24}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">
                WE KNOW YOUR CUSTOMER.
              </span>
            </h1>
            <p className="type-body mt-5 max-w-2xl text-[#596579]">
              Supreme Ads is built as a creative and performance partner for Indian businesses—not
              just a team that posts graphics or boosts ads. We study who buys from you, shape
              campaigns around real behaviour, and connect enquiries to structured follow-ups.
            </p>
          </div>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-8 h-60 w-60 rounded-full opacity-55 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, #FF6548 0%, #8657E8 50%, #1838E8 100%)',
              }}
            />
            <MediaFrame
              src={IMAGES.heroStudio}
              alt="Supreme Ads team collaborating inside modern creative performance studio"
              aspectClass="aspect-[16/9] max-h-[520px] w-full"
              className="relative z-10 rounded-3xl border-2 border-white shadow-xl"
              priority
            />
          </div>
        </div>
      </section>

      <RevealSection className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-5">
              <h2 className="type-h2 text-[#202431]">Two pillars drive every decision.</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl bg-[#1838E8] p-7 text-white sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                  Pillar 01
                </p>
                <p className="mt-3 font-heading text-2xl font-extrabold leading-tight text-white">
                  WE TURN CLICKS INTO CUSTOMERS.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  Attention only matters when it turns into genuine conversations, bookings, and
                  sales. Every creative and landing page is built around conversion clarity.
                </p>
              </div>
              <div className="rounded-2xl bg-[#202431] p-7 text-white sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6548]">
                  Pillar 02
                </p>
                <p className="mt-3 font-heading text-2xl font-extrabold leading-tight text-white">
                  WE KNOW YOUR CUSTOMER.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  From real estate families in Gurugram to wedding couples in Delhi and B2B buyers
                  in Pune, knowing the audience comes before every ad rupee.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-reveal>
            <h2 className="type-h2 text-[#202431]">How we partner with founders</h2>
            <p className="type-body mt-4 text-[#596579]">
              Straightforward thinking, energetic creative work, and practical systems.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: '01.',
                accent: '#1838E8',
                title: 'Plain, Direct Communication',
                text: 'We explain who we are targeting, why a creative hook works, and what happens to every enquiry—without confusing agency jargon.',
              },
              {
                num: '02.',
                accent: '#FF6548',
                title: 'Connected Growth Chain',
                text: 'Ads, landing pages, social media credibility, and CRM pipelines work best when built together instead of across disconnected vendors.',
              },
              {
                num: '03.',
                accent: '#8657E8',
                title: 'Honest Optimization',
                text: 'We never invent numbers or hide behind vanity impressions. We inspect lead quality directly with your team and refine weekly.',
              },
            ].map((item) => (
              <div
                key={item.num}
                data-reveal
                className="relative overflow-hidden rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-7"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: item.accent }}
                />
                <span
                  className="font-heading text-lg font-extrabold tabular-nums"
                  style={{ color: item.accent }}
                >
                  {item.num}
                </span>
                <h3 className="type-h3 mt-3 text-[#202431]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#596579]">{item.text}</p>
              </div>
            ))}
          </div>

          <div
            data-reveal
            className="mt-14 flex flex-col justify-between gap-6 rounded-3xl bg-[#101D35] p-8 text-white sm:flex-row sm:items-center sm:p-12"
          >
            <div>
              <h3 className="font-heading text-2xl font-extrabold text-white">
                Your next customer could start here.
              </h3>
              <p className="mt-2 text-sm text-white/80 sm:text-base">
                Let&apos;s understand your business and build something that moves it forward.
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
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                <span>{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
