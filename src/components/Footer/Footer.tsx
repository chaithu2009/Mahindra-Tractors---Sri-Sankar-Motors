import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030304] text-white border-t border-white/10 overflow-hidden">
      {/* Subtle Mahindra Red Horizon Illumination */}
      <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-mahindraRed/85 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[180px] bg-mahindraRed/10 blur-[110px]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-16 pb-10">
        {/* Closing Brand Signature */}
        <div className="pb-12 mb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              {/* Official Selected Red Oval Mahindra Emblem */}
              <img loading="lazy" decoding="async"
                src="/images/brand/mahindra-oval-emblem.webp"
                alt="Mahindra Tractors"
                className="h-8 sm:h-10 w-auto object-contain shrink-0"
              />
              <div>
                <div className="font-display font-black tracking-[0.04em] text-2xl sm:text-3xl text-white uppercase leading-none">
                  SRI SANKAR MOTORS
                </div>
                <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-mahindraRed mt-1">
                  {BUSINESS_INFO.showroomBrand}
                </div>
              </div>
            </div>

            <h2 className="font-display font-black uppercase tracking-[-0.02em] text-2xl sm:text-4xl text-white">
              “POWERING FARMING. <span className="text-mahindraRed">EMPOWERING FARMERS.</span>”
            </h2>
            <p className="mt-2 text-sm text-metallicSilver">
              Experience, trust and commitment behind every journey.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-2.5 rounded-md mahindra-btn-outline text-[11px] font-mono uppercase tracking-wider text-white"
          >
            <ArrowUp className="w-3.5 h-3.5 text-mahindraRed" />
            <span>Back to Top</span>
          </button>
        </div>

        {/* Core Dealership Columns (Minimal, Luxury Spacing) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Short Dealership Description */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-mahindraRed">
              Authorized Dealership
            </div>
            <p className="text-xs sm:text-sm text-metallicSilver leading-relaxed max-w-sm">
              {BUSINESS_INFO.trustDescription}
            </p>
          </div>

          {/* Complete Existing Address */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-mahindraRed">
              Showroom Location
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90 leading-relaxed">
              <MapPin className="w-4 h-4 text-mahindraRed shrink-0 mt-1" />
              <span>
                {BUSINESS_INFO.address.landmark},
                <br />
                {BUSINESS_INFO.address.locality},
                <br />
                {BUSINESS_INFO.address.statePostalCountry}
              </span>
            </div>
            <div className="text-xs font-mono text-metallicSilver pl-6">
              {BUSINESS_INFO.contact.hours}
            </div>
          </div>

          {/* Existing Contact Details & Navigation */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-mahindraRed">
              Direct Contact
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <a
                href={BUSINESS_INFO.contact.telHref}
                className="flex items-center gap-2.5 text-white hover:text-mahindraRed transition-colors"
              >
                <Phone className="w-4 h-4 text-mahindraRed shrink-0" />
                <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.contact.mailtoHref}
                className="flex items-center gap-2.5 text-white hover:text-mahindraRed transition-colors"
              >
                <Mail className="w-4 h-4 text-mahindraRed shrink-0" />
                <span>{BUSINESS_INFO.contact.email}</span>
              </a>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-metallicSilver">
              <Link to="/tractors" className="hover:text-white transition-colors">Tractors</Link>
              <Link to="/implements" className="hover:text-white transition-colors">Implements</Link>
              <Link to="/prices" className="hover:text-white transition-colors">Prices</Link>
              <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>

        {/* Horizontal Social Media & Follow Us Strip (Verified Accounts Only) */}
        <div className="py-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.26em] text-metallicSilver">
            Follow <span className="text-white">Sri Sankar Motors</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Instagram Follow Us (Awaiting verified dealership handle — never inventing fake URLs) */}
            <a
              href="#footer-instagram-pending"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = BUSINESS_INFO.contact.mailtoHref + '?subject=Instagram%20Link%20Request';
              }}
              title="Share your official Instagram URL to link directly here"
              className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-mahindraRed/15 border border-white/12 hover:border-mahindraRed/70 text-xs font-medium text-white transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-mahindraRed" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Follow Us on Instagram</span>
            </a>

            {/* Verified WhatsApp */}
            <a
              href={BUSINESS_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-mahindraRed/15 border border-white/12 hover:border-mahindraRed/70 text-xs font-medium text-white transition-all"
            >
              <MessageCircle className="w-4 h-4 text-mahindraRed" />
              <span>WhatsApp</span>
            </a>

            {/* Verified Mahindra Official YouTube */}
            <a
              href="https://www.youtube.com/@MahindraTractorsOfficial/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-mahindraRed/15 border border-white/12 hover:border-mahindraRed/70 text-xs font-medium text-white transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-mahindraRed" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>
              <span>YouTube</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-metallicSilver/70">
          <span>
            © {new Date().getFullYear()} SRI SANKAR MOTORS · Authorized Mahindra Tractors Dealership. All rights reserved.
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Maneswar · Halipali · Odisha
          </span>
        </div>
      </div>
    </footer>
  );
}
