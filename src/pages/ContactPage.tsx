import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Copy,
  ChevronDown,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { FAQS } from '../data/content';
import { useStore } from '../context/StoreContext';

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  pinCode: string;
  propertyType: string;
  requirement: string;
  productInterest: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  mobile: '',
  email: '',
  city: '',
  pinCode: '',
  propertyType: 'Residential Home / Apartment',
  requirement: 'Interior',
  productInterest: 'Interior Paints',
  message: '',
};

export const ContactPage: React.FC = () => {
  const { enquiryDraft, clearEnquiryDraft, showToast, currentQuery } = useStore();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (enquiryDraft) {
      setForm((prev) => ({
        ...prev,
        productInterest: enquiryDraft.productInterest || prev.productInterest,
        message: [
          enquiryDraft.shadeReference ? `Shade Reference: ${enquiryDraft.shadeReference}` : '',
          enquiryDraft.message || '',
        ]
          .filter(Boolean)
          .join('\n'),
      }));
      clearEnquiryDraft();
    }
  }, [enquiryDraft, clearEnquiryDraft]);

  useEffect(() => {
    if (currentQuery.get('section') === 'faq') {
      const el = document.getElementById('ovira-faq');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentQuery]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!/^[0-9+\-\s]{10,15}$/.test(form.mobile.trim())) {
      next.mobile = 'Please enter a valid 10–15 digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.city.trim()) next.city = 'Please enter your city.';
    if (!/^[0-9]{6}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Please enter a valid 6-digit PIN code.';
    }
    if (!form.message.trim()) next.message = 'Please share a brief note about your requirement.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const summary = [
      'OVIRA PAINTS — Quote Enquiry Summary',
      '------------------------------------',
      `Full Name: ${form.fullName.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `Email: ${form.email.trim()}`,
      `City: ${form.city.trim()}`,
      `PIN Code: ${form.pinCode.trim()}`,
      `Property Type: ${form.propertyType}`,
      `Requirement: ${form.requirement}`,
      `Product Interested In: ${form.productInterest}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

    setPreparedSummary(summary);
    showToast('Enquiry validated and formatted for dispatch');
  };

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const whatsappLink = preparedSummary
    ? `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(preparedSummary)}`
    : `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        'Hello OVIRA PAINTS, I would like a paint quote.',
      )}`;

  const mailtoLink = preparedSummary
    ? `mailto:${BRAND_CONFIG.contact.email}?subject=${encodeURIComponent(
        `OVIRA PAINTS Enquiry — ${form.city}`,
      )}&body=${encodeURIComponent(preparedSummary)}`
    : `mailto:${BRAND_CONFIG.contact.email}`;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E6E0EC]">
        <p className="text-xs font-semibold text-[#8A2A92] mb-2">Get a Quote / Contact Us</p>
        <h1 className="font-display text-3xl sm:text-5xl text-[#1A1046] leading-tight">
          Tell us about your space
        </h1>
        <p className="text-sm sm:text-base text-[#5E556F] mt-2.5 max-w-2xl leading-relaxed">
          Share your room type, preferred products, or shortlisted colour codes to prepare a structured quote enquiry.
        </p>
      </div>

      <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7">
          {preparedSummary ? (
            <div className="p-6 sm:p-8 rounded-xl bg-[#FAF8FC] border border-[#D8CFE3] space-y-5 animate-fade-up">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#8A2A92] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-2xl text-[#1A1046]">
                    Enquiry Summary Ready
                  </h2>
                  <p className="text-sm text-[#5E556F] mt-1 leading-relaxed">
                    Your details passed validation. Because no backend email or CRM endpoint is currently connected, this form does not submit automatically to a server. You can copy the summary or dispatch it directly via email or WhatsApp below.
                  </p>
                </div>
              </div>

              <pre className="p-4 rounded-lg bg-white border border-[#E6E0EC] text-xs font-mono text-[#181129] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {preparedSummary}
              </pre>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(preparedSummary).then(
                      () => showToast('Enquiry summary copied to clipboard'),
                      () => showToast('Select text above to copy'),
                    );
                  }}
                  className="px-4 py-2.5 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy Summary
                </button>
                <a
                  href={mailtoLink}
                  className="px-4 py-2.5 rounded-md border border-[#1A1046] text-[#1A1046] hover:bg-[#1A1046] hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Open in Email Client
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-md bg-[#D6007B] hover:bg-[#B80069] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Send via WhatsApp
                </a>
              </div>

              <button
                type="button"
                onClick={() => setPreparedSummary(null)}
                className="text-xs font-semibold text-[#5E556F] hover:text-[#1A1046] underline cursor-pointer"
              >
                Edit enquiry details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => update('fullName', e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className={`w-full px-3.5 py-2.5 rounded-md border text-sm focus:outline-none ${
                      errors.fullName
                        ? 'border-[#C21873] bg-[#FFF7FB]'
                        : 'border-[#D8CFE3] focus:border-[#8A2A92]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#C21873] mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => update('mobile', e.target.value)}
                    placeholder="+91 98000 00000"
                    className={`w-full px-3.5 py-2.5 rounded-md border text-sm tabular-nums focus:outline-none ${
                      errors.mobile
                        ? 'border-[#C21873] bg-[#FFF7FB]'
                        : 'border-[#D8CFE3] focus:border-[#8A2A92]'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="text-xs text-[#C21873] mt-1">{errors.mobile}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="sm:col-span-1">
                  <label htmlFor="email" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="name@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-md border text-sm focus:outline-none ${
                      errors.email
                        ? 'border-[#C21873] bg-[#FFF7FB]'
                        : 'border-[#D8CFE3] focus:border-[#8A2A92]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-[#C21873] mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="city" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                    City *
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={(e) => update('city', e.target.value)}
                    placeholder="e.g. Jaipur"
                    className={`w-full px-3.5 py-2.5 rounded-md border text-sm focus:outline-none ${
                      errors.city
                        ? 'border-[#C21873] bg-[#FFF7FB]'
                        : 'border-[#D8CFE3] focus:border-[#8A2A92]'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-xs text-[#C21873] mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="pinCode" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    id="pinCode"
                    type="text"
                    maxLength={6}
                    value={form.pinCode}
                    onChange={(e) => update('pinCode', e.target.value.replace(/\D/g, ''))}
                    placeholder="302001"
                    className={`w-full px-3.5 py-2.5 rounded-md border text-sm font-mono tabular-nums focus:outline-none ${
                      errors.pinCode
                        ? 'border-[#C21873] bg-[#FFF7FB]'
                        : 'border-[#D8CFE3] focus:border-[#8A2A92]'
                    }`}
                  />
                  {errors.pinCode && (
                    <p className="text-xs text-[#C21873] mt-1">{errors.pinCode}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="propertyType" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                    Type of Property
                  </label>
                  <select
                    id="propertyType"
                    value={form.propertyType}
                    onChange={(e) => update('propertyType', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFE3] bg-white text-sm focus:border-[#8A2A92] focus:outline-none"
                  >
                    <option>Residential Home / Apartment</option>
                    <option>Independent Villa</option>
                    <option>Commercial / Office Space</option>
                    <option>Hospitality / Retail</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="requirement" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                    Interior or Exterior
                  </label>
                  <select
                    id="requirement"
                    value={form.requirement}
                    onChange={(e) => update('requirement', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFE3] bg-white text-sm focus:border-[#8A2A92] focus:outline-none"
                  >
                    <option>Interior</option>
                    <option>Exterior</option>
                    <option>Both Interior &amp; Exterior</option>
                    <option>Waterproofing / Repair</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="productInterest" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                    Product Interested In
                  </label>
                  <select
                    id="productInterest"
                    value={form.productInterest}
                    onChange={(e) => update('productInterest', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFE3] bg-white text-sm focus:border-[#8A2A92] focus:outline-none"
                  >
                    <option>Interior Paints</option>
                    <option>Exterior Paints</option>
                    <option>Waterproofing Solutions</option>
                    <option>Enamels</option>
                    <option>Primers &amp; Putty</option>
                    <option>Wood Finishes</option>
                    <option>Textures &amp; Decorative Finishes</option>
                    <option>Multiple Products</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-[#3D3350] mb-1.5">
                  Message &amp; Shade References *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Share approximate area, shortlisted shade codes, or questions..."
                  className={`w-full px-3.5 py-2.5 rounded-md border text-sm focus:outline-none ${
                    errors.message
                      ? 'border-[#C21873] bg-[#FFF7FB]'
                      : 'border-[#D8CFE3] focus:border-[#8A2A92]'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-[#C21873] mt-1">{errors.message}</p>
                )}
              </div>

              <div className="flex items-start gap-2.5 text-xs text-[#5E556F] bg-[#FAF8FC] border border-[#EAE4EF] rounded-lg px-4 py-3">
                <Info className="w-4 h-4 text-[#8A2A92] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Backend CRM / email endpoint is not yet connected. Submitting prepares a validated enquiry summary you can copy or send directly via email or WhatsApp.
                </p>
              </div>

              <button
                type="submit"
                className="px-7 py-3 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Enquiry
              </button>
            </form>
          )}
        </div>

        {/* Contact Info Column */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#FAF8FC] border border-[#E6E0EC] rounded-xl p-6 sm:p-7 space-y-5">
            <h2 className="font-display text-2xl text-[#1A1046]">Direct Contact</h2>
            <p className="text-xs text-[#7A708B]">
              Editable placeholder contact fields — configure official details in <code>src/config/brand.ts</code>.
            </p>

            <div className="space-y-4 text-sm text-[#4B425C] pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D6007B] shrink-0 mt-1" />
                <span>{BRAND_CONFIG.contact.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D6007B] shrink-0" />
                <a
                  href={`tel:${BRAND_CONFIG.contact.supportPhone.replace(/\s+/g, '')}`}
                  className="hover:text-[#1A1046] font-medium tabular-nums"
                >
                  {BRAND_CONFIG.contact.supportPhone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D6007B] shrink-0" />
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="hover:text-[#1A1046] font-medium"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </div>
              <p className="text-xs text-[#7A708B]">{BRAND_CONFIG.contact.hours}</p>
            </div>

            <div className="pt-3 border-t border-[#E6E0EC]">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-md bg-[#D6007B] hover:bg-[#B80069] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp (Configurable)
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* FAQs */}
      <section id="ovira-faq" className="mt-10 pt-12 border-t border-[#E6E0EC]">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#8A2A92] mb-2">Customer Support</p>
          <h2 className="font-display text-3xl text-[#1A1046] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#E6E0EC] border-y border-[#E6E0EC]">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={open}
                  >
                    <span className="text-[15px] font-semibold text-[#1A1046]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8A2A92] shrink-0 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-4 text-sm text-[#5E556F] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
