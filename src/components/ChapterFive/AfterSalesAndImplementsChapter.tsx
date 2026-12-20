import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, MessageCircle, Phone, Scale, ShieldCheck, Wrench } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';

gsap.registerPlugin(ScrollTrigger);

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function AfterSalesAndImplementsChapter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const p = reducedMotion ? 0.85 : clamp01(scrollProgress);

  // Three scroll-driven editorial beats (zero autoplay, smooth reverse)
  const opImplements = smoothStep(0.0, 0.08, p) * (1 - smoothStep(0.32, 0.40, p));
  const opOwnership = smoothStep(0.34, 0.42, p) * (1 - smoothStep(0.66, 0.74, p));
  const opConsultation = smoothStep(0.68, 0.76, p);

  return (
    <section
      id="scene-05-continuation"
      ref={containerRef}
      aria-label="Field Precision, Genuine Care and Showroom Consultation"
      className="relative h-[340vh] bg-[#020203] text-white border-t border-white/10"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#020203] flex items-center pt-[72px] px-5 sm:px-10 lg:px-14">
        {/* Consistent Deep Matte-Black Studio + Subtle Crimson Floor Horizon */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 56% at 54% 58%, rgba(205, 16, 34, 0.14) 0%, rgba(18, 4, 7, 0.36) 46%, #020203 86%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute top-[74px] inset-x-0 h-px pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(227,24,55,0.48) 50%, transparent 100%)',
            transform: `scaleX(${0.3 + p * 0.7})`,
          }}
        />

        {/* ============================================================
            BEAT 05A: AGRICULTURAL IMPLEMENTS & FIELD PRECISION
           ============================================================ */}
        {opImplements > 0.005 && (
          <div
            style={{ opacity: opImplements }}
            className="absolute inset-0 z-20 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 flex items-center"
          >
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pt-8">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.3em] text-mahindraRed">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Matched Implements · Precision Engineering</span>
                </div>

                <h2 className="font-display font-black uppercase tracking-[-0.02em] leading-[0.94] text-3xl sm:text-5xl lg:text-6xl text-white">
                  BUILT BEYOND <span className="text-mahindraRed">THE TRACTOR.</span>
                </h2>

                <div className="w-14 h-[2px] bg-mahindraRed rounded-full" />

                <p className="text-sm sm:text-base text-metallicSilver leading-relaxed max-w-xl">
                  From wet paddy puddling to deep primary tillage, genuine Mahindra agricultural
                  implements are calibrated to match your tractor’s PTO output and ADDC hydraulic
                  lift geometry.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 pt-2 border-t border-white/10 text-xs sm:text-sm text-white/90">
                  {[
                    'Gyrovator Rotavators',
                    'Spring Cultivators',
                    'Reversible MB Ploughs',
                    'Seed-Cum-Fertilizer Drills',
                    'Offset Disc Harrows',
                    'Harvesting Equipment',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-mahindraRed shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/implements"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md mahindra-btn-outline text-xs sm:text-sm font-semibold uppercase tracking-wider text-white"
                  >
                    <span>Explore Implements</span>
                    <ArrowRight className="w-4 h-4 text-mahindraRed" />
                  </Link>
                  <Link
                    to="/tractors"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/15 hover:border-white/40 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/85"
                  >
                    <span>Full Tractor Range</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden border border-white/12 bg-[#060608] aspect-[16/10] shadow-[0_30px_70px_rgba(0,0,0,0.95)]">
                  <img
                    src="/images/implements/rotavator.jpg"
                    alt="Mahindra Gyrovator Rotavators at Sri Sankar Showroom"
                    style={{
                      transform: `scale(${1.05 - smoothStep(0.0, 0.35, p) * 0.05})`,
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#020203]/85 via-transparent to-[#020203]/20"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                    <span className="text-white">Genuine Mahindra Implements</span>
                    <span className="text-mahindraRed">30 – 60 HP Compatible</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            BEAT 05B: OWNERSHIP, SPARES & TRANSPARENT PRICE GUIDANCE
           ============================================================ */}
        {opOwnership > 0.005 && (
          <div
            style={{ opacity: opOwnership }}
            className="absolute inset-0 z-20 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 flex items-center"
          >
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pt-8">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="relative rounded-2xl overflow-hidden border border-white/12 bg-[#060608] aspect-[16/10] shadow-[0_30px_70px_rgba(0,0,0,0.95)]">
                  <img
                    src="/images/details/detail-operator-station.jpg"
                    alt="Mahindra Ergonomics, Controls & Genuine Engineering"
                    style={{
                      transform: `scale(${1.05 - smoothStep(0.35, 0.68, p) * 0.05})`,
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#020203]/85 via-transparent to-[#020203]/25"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                    <span className="text-white">After-Sales &amp; Genuine Parts</span>
                    <span className="text-mahindraRed">6-Year Warranty Support</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.3em] text-mahindraRed">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Ownership Experience · Sri Sankar Motors</span>
                </div>

                <h2 className="font-display font-black uppercase tracking-[-0.02em] leading-[0.94] text-3xl sm:text-5xl lg:text-6xl text-white">
                  DEPENDABLE <span className="text-mahindraRed">EVERY SEASON.</span>
                </h2>

                <div className="w-14 h-[2px] bg-mahindraRed rounded-full" />

                <p className="text-sm sm:text-base text-metallicSilver leading-relaxed max-w-xl">
                  Choosing the right horsepower and drivetrain is only the first step. Our team
                  supports farmers long after delivery with genuine Mahindra spare parts, periodic
                  service guidance, and straightforward quotation consultation.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                  <div className="border-l-2 border-mahindraRed pl-4">
                    <div className="text-xs font-semibold text-white">Model &amp; Variant Selection</div>
                    <div className="text-xs text-metallicSilver mt-0.5">
                      Compare 2WD vs 4WD torque, PTO &amp; lift capacity side by side.
                    </div>
                  </div>
                  <div className="border-l-2 border-white/30 pl-4">
                    <div className="text-xs font-semibold text-white">Transparent Quotations</div>
                    <div className="text-xs text-metallicSilver mt-0.5">
                      Confirmed on-road pricing &amp; implement bundle details directly at showroom.
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/prices"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md mahindra-btn-outline text-xs sm:text-sm font-semibold uppercase tracking-wider text-white"
                  >
                    <span>Request a Quotation</span>
                    <ArrowRight className="w-4 h-4 text-mahindraRed" />
                  </Link>
                  <Link
                    to="/compare"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/15 hover:border-white/40 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/85"
                  >
                    <Scale className="w-4 h-4 text-mahindraRed" />
                    <span>Compare Models</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            BEAT 05C: PERSONAL SHOWROOM VISIT & DIRECT CONSULTATION
           ============================================================ */}
        {opConsultation > 0.005 && (
          <div
            style={{ opacity: opConsultation }}
            className="absolute inset-0 z-20 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 flex items-center"
          >
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pt-8">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.3em] text-mahindraRed">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Maneswar, Halipali · Odisha</span>
                </div>

                <h2 className="font-display font-black uppercase tracking-[-0.02em] leading-[0.94] text-3xl sm:text-5xl lg:text-6xl text-white">
                  EXPERIENCE IT <span className="text-mahindraRed">IN PERSON.</span>
                </h2>

                <div className="w-14 h-[2px] bg-mahindraRed rounded-full" />

                <p className="text-sm sm:text-base text-metallicSilver leading-relaxed max-w-xl">
                  Visit our authorized Mahindra Tractors showroom near Punjab National Bank in
                  Maneswar to inspect tractors, discuss soil-matched implements, and speak directly
                  with our leadership team.
                </p>

                <div className="space-y-2.5 text-xs sm:text-sm pt-2 border-t border-white/10">
                  <div className="text-white font-medium">{BUSINESS_INFO.address.fullSingleLine}</div>
                  <div className="text-metallicSilver font-mono text-xs">{BUSINESS_INFO.contact.hours}</div>
                  <div className="flex flex-wrap items-center gap-5 pt-1">
                    <a
                      href={BUSINESS_INFO.contact.telHref}
                      className="inline-flex items-center gap-2 text-white font-semibold hover:text-mahindraRed transition-colors"
                    >
                      <Phone className="w-4 h-4 text-mahindraRed" />
                      <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-white font-semibold hover:text-mahindraRed transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-mahindraRed" />
                      <span>WhatsApp Direct</span>
                    </a>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/contact#enquiry"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md mahindra-btn-outline text-xs sm:text-sm font-semibold uppercase tracking-wider text-white"
                  >
                    <span>Book Showroom Consultation</span>
                    <ArrowRight className="w-4 h-4 text-mahindraRed" />
                  </Link>
                  <a
                    href={BUSINESS_INFO.address.googleMapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/15 hover:border-white/40 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/85"
                  >
                    <span>Google Maps Directions</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden border border-white/12 bg-[#060608] aspect-[16/10] shadow-[0_30px_70px_rgba(0,0,0,0.95)]">
                  <img
                    src={BUSINESS_INFO.showroomImages.facade}
                    alt="Sri Sankar Authorized Mahindra Tractors Showroom Entrance"
                    style={{
                      transform: `scale(${1.04 - smoothStep(0.70, 1.0, p) * 0.04})`,
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#020203]/85 via-transparent to-[#020203]/25"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                    <span className="text-white">Authorized Mahindra Showroom</span>
                    <span className="text-mahindraRed">Maneswar · Odisha 768005</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
