import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BadgeIndianRupee,
  Clock,
  ExternalLink,
  Mail,
  MessageSquare,
  Phone,
  Store,
} from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { EnquiryForm, type EnquiryType } from '../../components/Enquiry/EnquiryForm';
import { soundEngine } from '../../utils/soundDesign';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const modelParam = searchParams.get('model') || '';
  const initialType = (searchParams.get('type') as EnquiryType) || 'New Tractor Quotation';
  const [selectedType, setSelectedType] = useState<EnquiryType>(initialType);
  const [activeOption, setActiveOption] = useState<'query' | 'quote' | 'showroom'>(() => {
    if (initialType === 'Showroom Visit & Test Drive') return 'showroom';
    if (initialType === 'Service & Genuine Parts') return 'query';
    return 'quote';
  });

  const selectSupportMode = (
    mode: 'query' | 'quote' | 'showroom',
    type: EnquiryType,
    focusFieldId: string
  ) => {
    soundEngine.playMechanicalClick();
    setActiveOption(mode);
    setSelectedType(type);
    requestAnimationFrame(() => {
      const target = document.getElementById(focusFieldId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus();
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 space-y-12">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Authorized Mahindra Tractors Customer Support</span>
          </div>
          <h1 className="font-display font-black uppercase tracking-[-0.02em] text-4xl sm:text-6xl text-white">
            CUSTOMER <span className="text-mahindraRed">SUPPORT &amp; ENQUIRY</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-metallicSilver max-w-2xl">
            Connect directly with Sri Sankar Motors in Maneswar, Odisha for tractor quotations,
            showroom consultations, spare-parts guidance, or general enquiries.
          </p>
        </div>

        {/* Restored Customer-Support Quick Options */}
        <div
          aria-label="Customer support options"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <button
            type="button"
            onClick={() => selectSupportMode('query', 'Service & Genuine Parts', 'enq-message')}
            className={`text-left glass-panel rounded-2xl p-5 border transition-colors ${
              activeOption === 'query'
                ? 'border-mahindraRed bg-mahindraRed/10'
                : 'border-white/10 hover:border-mahindraRed/50'
            }`}
          >
            <MessageSquare className="w-5 h-5 text-mahindraRed mb-3" />
            <div className="font-display font-bold text-lg text-white">Enter Your Query</div>
            <p className="mt-1 text-xs text-metallicSilver">
              Share your tractor, implement, or service question directly.
            </p>
          </button>

          <a
            href={BUSINESS_INFO.contact.telHref}
            onClick={() => soundEngine.playMechanicalClick()}
            className="text-left glass-panel rounded-2xl p-5 border border-white/10 hover:border-mahindraRed/60 transition-colors block"
          >
            <Phone className="w-5 h-5 text-mahindraRed mb-3" />
            <div className="font-display font-bold text-lg text-white">Call / Contact</div>
            <p className="mt-1 text-xs text-metallicSilver">
              Speak directly on {BUSINESS_INFO.contact.phoneDisplay}
            </p>
          </a>

          <button
            type="button"
            onClick={() => selectSupportMode('quote', 'New Tractor Quotation', 'enq-name')}
            className={`text-left glass-panel rounded-2xl p-5 border transition-colors ${
              activeOption === 'quote'
                ? 'border-mahindraRed bg-mahindraRed/10'
                : 'border-white/10 hover:border-mahindraRed/50'
            }`}
          >
            <BadgeIndianRupee className="w-5 h-5 text-mahindraRed mb-3" />
            <div className="font-display font-bold text-lg text-white">Request a Quotation</div>
            <p className="mt-1 text-xs text-metallicSilver">
              Get confirmed on-road pricing for any Mahindra model.
            </p>
          </button>

          <button
            type="button"
            onClick={() => selectSupportMode('showroom', 'Showroom Visit & Test Drive', 'enq-name')}
            className={`text-left glass-panel rounded-2xl p-5 border transition-colors ${
              activeOption === 'showroom'
                ? 'border-mahindraRed bg-mahindraRed/10'
                : 'border-white/10 hover:border-mahindraRed/50'
            }`}
          >
            <Store className="w-5 h-5 text-mahindraRed mb-3" />
            <div className="font-display font-bold text-lg text-white">Showroom Enquiry</div>
            <p className="mt-1 text-xs text-metallicSilver">
              Schedule a dealership visit or tractor consultation.
            </p>
          </button>
        </div>

        {/* Preserved Working Enquiry Interface */}
        <EnquiryForm preselectedModel={modelParam} preselectedType={selectedType} />

        {/* Existing Dealership Address, Hours, Direct Contact & Map Underneath */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="rounded-xl bg-obsidian border border-white/10 p-4">
                <div className="text-[11px] font-mono uppercase tracking-wider text-mahindraRed mb-1">
                  Dealership Address
                </div>
                <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
                  {BUSINESS_INFO.companyName}
                  <br />
                  {BUSINESS_INFO.address.landmark},
                  <br />
                  {BUSINESS_INFO.address.locality},
                  <br />
                  {BUSINESS_INFO.address.statePostalCountry}
                </p>
              </div>

              <div className="rounded-xl bg-obsidian border border-white/10 p-4 flex items-start gap-3">
                <Clock className="w-5 h-5 text-mahindraRed shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-metallicSilver">
                    Showroom Hours
                  </div>
                  <div className="text-sm text-white mt-0.5">{BUSINESS_INFO.contact.hours}</div>
                </div>
              </div>

              <div className="rounded-xl bg-obsidian border border-white/10 p-4 space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-metallicSilver">
                  Direct Contact
                </div>
                <a
                  href={BUSINESS_INFO.contact.telHref}
                  className="flex items-center gap-2 text-sm text-white hover:text-mahindraRed transition-colors"
                >
                  <Phone className="w-4 h-4 text-mahindraRed" />
                  <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.contact.mailtoHref}
                  className="flex items-center gap-2 text-sm text-white hover:text-mahindraRed transition-colors"
                >
                  <Mail className="w-4 h-4 text-mahindraRed" />
                  <span>{BUSINESS_INFO.contact.email}</span>
                </a>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.address.googleMapsQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-md mahindra-btn-outline text-white text-xs font-semibold uppercase tracking-wider"
            >
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-4 h-4 text-mahindraRed" />
            </a>
          </div>

          <div className="lg:col-span-7 min-h-[380px] rounded-2xl overflow-hidden border border-white/10 bg-charcoal">
            <iframe
              title="Sri Sankar Motors Location — Maneswar, Halipali, Odisha"
              src={BUSINESS_INFO.address.googleMapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[380px] border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
