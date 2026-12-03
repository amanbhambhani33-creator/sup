import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle, ArrowRight, Loader2 } from 'lucide-react';
import { WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

const SERVICE_OPTIONS = [
  'Meta Ads & Performance Marketing',
  'Lead Generation',
  'Real Estate Marketing',
  'Event & Wedding Marketing',
  'Private Theatre Marketing',
  'B2B & B2C Marketing',
  'D2C & E-commerce Growth',
  'Product Launch Campaigns',
  'Social Media Management',
  'CRM & Sales Automation',
  'Lead Management Systems',
  'Website Development',
  'Complete Growth System',
];

const BUDGET_OPTIONS = [
  'Under ₹50,000 / month',
  '₹50,000 – ₹1,50,000 / month',
  '₹1,50,000 – ₹5,00,000 / month',
  '₹5,00,000+ / month',
  'Website or CRM Project Only',
];

interface ContactFormProps {
  defaultService?: string;
}

export default function ContactForm({ defaultService = 'Complete Growth System' }: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState(
    SERVICE_OPTIONS.includes(defaultService) ? defaultService : 'Complete Growth System'
  );
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    whatsappUrl: string;
  } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }

    const digits = phone.replace(/[\s\-()+]/g, '');
    if (digits.length < 10 || digits.length > 15 || !/^\d+$/.test(digits)) {
      setError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }

    if (businessName.trim().length < 2) {
      setError('Please enter your business or brand name.');
      return;
    }

    if (city.trim().length < 2) {
      setError('Please enter your city.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          businessName: businessName.trim(),
          city: city.trim(),
          service,
          monthlyBudget,
          message: message.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || 'Could not submit your enquiry. Please try again or message us on WhatsApp.');
        return;
      }

      setSuccessData({
        referenceId: data.referenceId,
        whatsappUrl: data.whatsappUrl || buildWhatsAppUrl(),
      });
    } catch {
      setError(
        `We could not reach the server right now. You can reach us immediately on WhatsApp at ${WHATSAPP_NUMBER_DISPLAY}.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (successData) {
    return (
      <div className="rounded-2xl border border-[#E7ECF2] bg-[#F5F8FC] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#168DDA]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#168DDA]">
              Enquiry Received · Ref {successData.referenceId}
            </p>
            <h3 className="mt-1 font-heading text-xl font-bold text-[#101D35]">
              Thank you, {name}. We have received your details.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#596579] sm:text-base">
              Our team will review your business goals and get in touch shortly. For a faster
              conversation right now, click below to send your enquiry summary on WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={successData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#168DDA] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1279BD]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Continue on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSuccessData(null);
                  setName('');
                  setPhone('');
                  setBusinessName('');
                  setCity('');
                  setMonthlyBudget('');
                  setMessage('');
                }}
                className="inline-flex min-h-[48px] items-center rounded-lg border border-[#E7ECF2] bg-white px-4 py-3 text-sm font-semibold text-[#101D35] hover:bg-[#F5F8FC]"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E7ECF2] bg-white p-6 sm:p-8"
    >
      <div className="mb-6">
        <h3 className="type-h3 text-[#101D35]">Tell us about your business</h3>
        <p className="mt-1.5 text-sm text-[#596579]">
          Share a few details below and we will schedule a focused discovery conversation.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[#101D35]">
            Your Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rajesh Sharma"
            className="min-h-[48px] w-full rounded-lg border border-[#E7ECF2] bg-white px-3.5 py-2.5 text-[15px] text-[#101D35] placeholder:text-[#596579]/60 focus:border-[#168DDA] focus:outline-none focus:ring-2 focus:ring-[#168DDA]/20"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-[#101D35]">
            Phone / WhatsApp Number *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="min-h-[48px] w-full rounded-lg border border-[#E7ECF2] bg-white px-3.5 py-2.5 text-[15px] text-[#101D35] placeholder:text-[#596579]/60 focus:border-[#168DDA] focus:outline-none focus:ring-2 focus:ring-[#168DDA]/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-business"
            className="mb-1.5 block text-sm font-medium text-[#101D35]"
          >
            Business / Brand Name *
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Your company name"
            className="min-h-[48px] w-full rounded-lg border border-[#E7ECF2] bg-white px-3.5 py-2.5 text-[15px] text-[#101D35] placeholder:text-[#596579]/60 focus:border-[#168DDA] focus:outline-none focus:ring-2 focus:ring-[#168DDA]/20"
          />
        </div>

        <div>
          <label htmlFor="contact-city" className="mb-1.5 block text-sm font-medium text-[#101D35]">
            City *
          </label>
          <input
            id="contact-city"
            name="city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Delhi, Mumbai, Bengaluru"
            className="min-h-[48px] w-full rounded-lg border border-[#E7ECF2] bg-white px-3.5 py-2.5 text-[15px] text-[#101D35] placeholder:text-[#596579]/60 focus:border-[#168DDA] focus:outline-none focus:ring-2 focus:ring-[#168DDA]/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-sm font-medium text-[#101D35]"
          >
            Primary Requirement
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="min-h-[48px] w-full rounded-lg border border-[#E7ECF2] bg-white px-3.5 py-2.5 text-[15px] text-[#101D35] focus:border-[#168DDA] focus:outline-none focus:ring-2 focus:ring-[#168DDA]/20"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-budget"
            className="mb-1.5 block text-sm font-medium text-[#101D35]"
          >
            Monthly Marketing Budget (Optional)
          </label>
          <select
            id="contact-budget"
            name="monthlyBudget"
            value={monthlyBudget}
            onChange={(e) => setMonthlyBudget(e.target.value)}
            className="min-h-[48px] w-full rounded-lg border border-[#E7ECF2] bg-white px-3.5 py-2.5 text-[15px] text-[#101D35] focus:border-[#168DDA] focus:outline-none focus:ring-2 focus:ring-[#168DDA]/20"
          >
            <option value="">Select range</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[#101D35]">
          What are you looking to improve? (Optional)
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your customers, current enquiries, or website/CRM challenges..."
          className="w-full rounded-lg border border-[#E7ECF2] bg-white px-3.5 py-3 text-[15px] text-[#101D35] placeholder:text-[#596579]/60 focus:border-[#168DDA] focus:outline-none focus:ring-2 focus:ring-[#168DDA]/20"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#1838E8] px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#101D35] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Let&apos;s Talk Growth</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-semibold text-[#202431] hover:text-[#1838E8]"
        >
          <MessageCircle className="h-4 w-4 text-[#1838E8]" aria-hidden="true" />
          <span>Or WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
        </a>
      </div>
    </form>
  );
}
