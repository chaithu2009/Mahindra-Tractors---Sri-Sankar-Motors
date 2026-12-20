import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, OWNERS } from '../../data/business';

gsap.registerPlugin(ScrollTrigger);

const PORTFOLIO_INTERVAL_MS = 2500;
const OPENING_DURATION_MS = 9000;

/** Subtle, continuous cinematic background (sits behind all content, low opacity for readability). */
function LegacyAmbientBackground() {
  return (
    <div aria-hidden="true" className="legacy-ambient absolute inset-0 pointer-events-none overflow-hidden z-0">
      <div className="legacy-ambient-glow legacy-ambient-glow-a" />
      <div className="legacy-ambient-glow legacy-ambient-glow-b" />
      <div className="legacy-ambient-sweep" />
    </div>
  );
}
const SRIHARI_PHOTO_PATH = '/images/legacy-srihari.jpg';

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

interface IndividualPortfolioData {
  id: string;
  fullName: string;
  roleTitle: string;
  photo: string;
  photoAlt: string;
  quote?: string;
  bio: string;
  points: string[];
  icon: 'award' | 'shield';
}

export function LegacyShowcase() {
  const openingRef = useRef<HTMLDivElement>(null);
  const portfolioSectionRef = useRef<HTMLDivElement>(null);
  const portfolioStageRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);

  const [pOpening, setPOpening] = useState(0);
  const [pFinale, setPFinale] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Visibility-based automatic portfolio alternation state (2500ms interval)
  const [isPortfolioVisible, setIsPortfolioVisible] = useState(false);
  const [activePortfolio, setActivePortfolio] = useState<0 | 1>(0);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    if (finaleRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: finaleRef.current,
          start: 'top 85%',
          end: 'top 25%',
          scrub: 0.16,
          onUpdate: (self) => setPFinale(self.progress),
        })
      );
    }

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  // Scene 5A: start the opening sequence automatically (once) when it enters the viewport
  useEffect(() => {
    const el = openingRef.current;
    if (!el) return;
    let rafId = 0;
    let started = false;

    const run = () => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const next = clamp01((now - startTime) / OPENING_DURATION_MS);
        setPOpening(next);
        if (next < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !started) {
          started = true;
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Observe ONLY the stationary portfolio presentation container
  useEffect(() => {
    const el = portfolioStageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsPortfolioVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Start controlled 2500ms opacity alternation ONLY when portfolio section is active & visible
  useEffect(() => {
    if (!isPortfolioVisible || reducedMotion) {
      setActivePortfolio(0);
      return;
    }

    setActivePortfolio(0);
    const intervalId = window.setInterval(() => {
      setActivePortfolio((prev) => (prev === 0 ? 1 : 0));
    }, PORTFOLIO_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPortfolioVisible, reducedMotion]);

  const p1 = reducedMotion ? 0.65 : clamp01(pOpening);
  const opIntro = (1 - smoothStep(0.24, 0.34, p1)) * smoothStep(0.0, 0.04, p1);
  const opCoPartners = smoothStep(0.30, 0.44, p1);

  const finaleOpacity = reducedMotion ? 1 : 0.2 + 0.8 * clamp01(pFinale);

  const principal = OWNERS[0];
  const partner = OWNERS[1];

  const portfolios: IndividualPortfolioData[] = [
    {
      id: 'rao-portfolio',
      fullName: principal.fullName,
      roleTitle: principal.roleTitle,
      photo: principal.photoSlotPath,
      photoAlt: `${principal.fullName} — Dealer Principal`,
      quote: '“23 YEARS OF TRUST. EXPERIENCE. EXCELLENCE.”',
      bio: principal.bio,
      points: [
        '23+ years of tractor industry experience',
        'Extensive farmer & customer relationships',
        'Mahindra tractor sales expertise',
        'Quality product delivery & trusted guidance',
        'Dedicated after-sales assistance',
        'Supporting farmers & agricultural development',
      ],
      icon: 'award',
    },
    {
      id: 'srihari-portfolio',
      fullName: partner.fullName,
      roleTitle: partner.roleTitle,
      photo: SRIHARI_PHOTO_PATH,
      photoAlt: `${partner.fullName} — Managing Partner`,
      bio: partner.bio,
      points: [
        'Managing Partner at Sri Sankar Motors',
        'Transparent dealership operations',
        'Timely Mahindra tractor delivery',
        'Genuine spare-parts availability',
        'Long-term farmer & customer relationships',
        'Farmer-centred service & support',
      ],
      icon: 'shield',
    },
  ];

  return (
    <section
      id="scene-legacy"
      aria-label="The Legacy — Sri Sankar Motors Leadership"
      className="relative bg-[#020203] text-white border-t border-white/10"
    >
      {/* ====================================================================
          SUB-CHAPTER 5A: OPENING STATEMENT -> CO-PARTNERS (SINGLE COMBINED PHOTO)
          ==================================================================== */}
      <div ref={openingRef} className="relative h-screen min-h-[640px]">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#020203] flex items-center justify-center pt-[72px] px-4 sm:px-10 lg:px-14">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 72% 58% at 50% 50%, rgba(200, 14, 30, 0.14) 0%, rgba(20, 4, 7, 0.38) 46%, #020203 86%)',
            }}
          />
        <LegacyAmbientBackground />
          <div
            aria-hidden="true"
            className="absolute top-[74px] inset-x-0 h-px pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(227,24,55,0.55) 50%, transparent 100%)',
              transform: `scaleX(${0.25 + p1 * 0.75})`,
            }}
          />

          {/* OPENING STATEMENT (PRESERVED EXACTLY) */}
          {opIntro > 0.005 && (
            <div
              style={{
                opacity: opIntro,
                transform: `translateY(${(1 - smoothStep(0.0, 0.06, p1)) * 22}px)`,
              }}
              className="absolute inset-x-5 sm:inset-x-10 z-20 max-w-5xl mx-auto text-center pointer-events-none"
            >
              <div className="text-[11px] font-mono uppercase tracking-[0.34em] text-mahindraRed mb-4">
                Sri Sankar Motors · The Legacy
              </div>
              <h2 className="font-display font-black uppercase tracking-[-0.025em] leading-[0.95] text-4xl sm:text-6xl lg:text-7xl text-white">
                BEHIND EVERY LEGACY,{' '}
                <span className="text-mahindraRed block sm:inline">THERE ARE PEOPLE.</span>
              </h2>
              <div
                className="mt-6 mb-5 mx-auto h-[2px] bg-mahindraRed rounded-full"
                style={{ width: `${Math.min(96, 24 + p1 * 520)}px` }}
              />
              <p className="text-sm sm:text-lg text-metallicSilver max-w-2xl mx-auto leading-relaxed">
                Built on experience. Strengthened by trust. Driven by generations of commitment.
              </p>
            </div>
          )}

          {/* CO-PARTNERS: SINGLE COMBINED ORIGINAL PHOTOGRAPH + BOTH NAMES + DESCRIPTION */}
          {opCoPartners > 0.005 && (
            <div
              data-partner-slide="co-partners"
              style={{
                opacity: opCoPartners,
                transform: `translateY(${(1 - opCoPartners) * 18}px)`,
              }}
              className="relative z-20 w-full max-w-[1320px] mx-auto px-1 sm:px-4"
            >
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-[240px] sm:max-w-[320px] lg:max-w-[400px] aspect-[2/3] max-h-[36vh] sm:max-h-[46vh] lg:max-h-[64vh] rounded-2xl overflow-hidden border border-mahindraRed/45 shadow-[0_28px_80px_rgba(0,0,0,0.92)] bg-[#060608]">
                    <img loading="lazy" decoding="async"
                      src="/images/legacy-duo.jpg"
                      alt="M. Veera Muneshwar Rao and K. Srihari — Co-Partners of Sri Sankar Motors"
                      style={{
                        transform: `scale(${1.04 - smoothStep(0.32, 0.90, p1) * 0.04})`,
                      }}
                      className="w-full h-full object-cover object-top contrast-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#020203] via-transparent to-[#020203]/20"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-mahindraRed to-transparent"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3 sm:space-y-5">
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.3em] text-mahindraRed">
                    Sri Sankar Motors · Leadership Partnership
                  </div>
                  <h3 className="font-display font-black uppercase tracking-[-0.02em] leading-[0.95] text-3xl sm:text-5xl lg:text-6xl text-white">
                    CO-<span className="text-mahindraRed">PARTNERS</span>
                  </h3>
                  <div className="w-14 h-[2px] bg-mahindraRed rounded-full" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
                    <div className="p-3.5 sm:p-4 rounded-xl bg-[#07070a]/90 border border-white/15">
                      <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-mahindraRed mb-1">
                        Managing Partner
                      </div>
                      <div className="font-display font-bold text-base sm:text-xl text-white">
                        K. Srihari
                      </div>
                    </div>
                    <div className="p-3.5 sm:p-4 rounded-xl bg-[#07070a]/90 border border-mahindraRed/45">
                      <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-mahindraRed mb-1">
                        Dealer Principal · 23+ Years
                      </div>
                      <div className="font-display font-bold text-base sm:text-xl text-white">
                        M. Veera Muneshwar Rao
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-base text-metallicSilver leading-relaxed max-w-2xl">
                    Together in stewardship of <strong className="text-white">Sri Sankar Motors</strong>,{' '}
                    <strong className="text-white">K. Srihari</strong> and{' '}
                    <strong className="text-white">M. Veera Muneshwar Rao</strong> unite over two
                    decades of Mahindra tractor expertise, honest guidance, and dependable service for
                    every farming family we serve.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          SUB-CHAPTER 5B: VISIBILITY-CONTROLLED AUTOMATIC PORTFOLIO ALTERNATION
          Stationary container · 2500ms opacity crossfade · Rao <-> K. Shrihari
          ==================================================================== */}
      <div
        ref={portfolioSectionRef}
        id="scene-legacy-portfolios"
        className="relative min-h-screen w-full bg-[#020203] flex items-center justify-center pt-[76px] pb-12 px-5 sm:px-10 lg:px-14"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 72% 58% at 50% 50%, rgba(200, 14, 30, 0.14) 0%, rgba(20, 4, 7, 0.38) 46%, #020203 86%)',
          }}
        />
        <LegacyAmbientBackground />

        {/* Single stable-height portfolio stage (zero layout jump or scroll hijack) */}
        <div
          ref={portfolioStageRef}
          className="relative z-20 w-full max-w-[1440px] min-h-[600px] sm:min-h-[640px] lg:min-h-[560px] mx-auto"
        >
          {portfolios.map((item, idx) => {
            const isActive = activePortfolio === idx;
            return (
              <div
                key={item.id}
                data-portfolio-card={item.id}
                aria-hidden={!isActive}
                style={{
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? 'auto' : 'none',
                }}
                className="absolute inset-0 flex items-center transition-opacity duration-700 ease-in-out"
              >
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
                  {/* Same left screen position for both portfolios */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[410px] aspect-[3/4] max-h-[34vh] sm:max-h-[44vh] lg:max-h-[64vh] rounded-2xl overflow-hidden border border-mahindraRed/45 shadow-[0_28px_80px_rgba(227,24,55,0.18)] bg-[#060608]">
                      <img loading="lazy" decoding="async"
                        src={item.photo}
                        alt={item.photoAlt}
                        className={`w-full h-full object-cover contrast-[1.05] ${
                          item.id === 'srihari-portfolio' ? 'object-[50%_18%]' : 'object-top'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#020203] via-transparent to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-mahindraRed to-transparent"
                      />
                    </div>
                  </div>

                  {/* Same right screen position for both portfolios */}
                  <div className="lg:col-span-7 space-y-2.5 sm:space-y-4 lg:space-y-5">
                    <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed">
                      {item.icon === 'award' ? (
                        <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      )}
                      <span>{item.roleTitle}</span>
                    </div>

                    <h3 className="font-display font-black uppercase tracking-[-0.02em] leading-[0.95] text-2xl sm:text-4xl lg:text-5xl text-white">
                      {item.fullName}
                    </h3>

                    {item.quote ? (
                      <div className="py-1.5 px-3 sm:py-2 sm:px-4 inline-block border-l-2 border-mahindraRed bg-mahindraRed/10">
                        <span className="font-display font-extrabold tracking-wide text-xs sm:text-base lg:text-lg text-white">
                          {item.quote}
                        </span>
                      </div>
                    ) : (
                      <div className="w-14 h-[2px] bg-mahindraRed rounded-full" />
                    )}

                    <p className="text-xs sm:text-sm lg:text-base text-metallicSilver leading-relaxed max-w-2xl">
                      {item.bio}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 sm:gap-y-2.5 pt-1 sm:pt-2 text-xs sm:text-sm text-white/90">
                      {item.points.map((pt) => (
                        <div key={pt} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-mahindraRed shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          SUB-CHAPTER 5C: DIRECT TRANSITION TO SRI SHANKAR MOTORS · 23 YEARS OF TRUST
          (Foundations of Our Legacy completely removed)
          ==================================================================== */}
      <div
        ref={finaleRef}
        id="scene-legacy-finale"
        className="relative min-h-screen w-full bg-[#020203] flex items-center justify-center pt-[76px] pb-16 px-5 sm:px-10 lg:px-14"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 72% 58% at 50% 50%, rgba(200, 14, 30, 0.14) 0%, rgba(20, 4, 7, 0.38) 46%, #020203 86%)',
          }}
        />
        <LegacyAmbientBackground />
        <div
          style={{ opacity: finaleOpacity }}
          className="relative z-20 w-full max-w-4xl text-center space-y-5 sm:space-y-6 mx-auto"
        >
          <img loading="lazy" decoding="async"
            src="/images/brand/mahindra-oval-emblem.webp"
            alt="Mahindra Tractors Emblem"
            className="h-10 sm:h-12 w-auto mx-auto object-contain"
          />
          <div className="text-xs font-mono uppercase tracking-[0.32em] text-mahindraRed">
            {BUSINESS_INFO.showroomBrand} · Authorized Dealership
          </div>

          <h3 className="font-display font-black uppercase tracking-[-0.02em] leading-[0.94] text-4xl sm:text-6xl lg:text-7xl text-white">
            SRI SANKAR <span className="text-mahindraRed">MOTORS</span>
          </h3>

          <div className="inline-block px-5 py-2 border border-mahindraRed/50 bg-mahindraRed/10 rounded-full">
            <span className="font-display font-extrabold uppercase tracking-[0.22em] text-sm sm:text-lg text-white">
              23 YEARS OF TRUST
            </span>
          </div>

          <p className="text-xs sm:text-base text-metallicSilver max-w-2xl mx-auto leading-relaxed">
            {BUSINESS_INFO.trustDescription}
          </p>

          <div className="h-px w-64 mx-auto bg-gradient-to-r from-transparent via-mahindraRed to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left pt-1">
            <div className="p-4 rounded-xl bg-[#08080b]/90 border border-white/10">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-mahindraRed mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>Showroom Address</span>
              </div>
              <div className="text-xs sm:text-sm text-white leading-relaxed">
                Nearby Punjab National Bank,
                <br />
                MANESWAR, Halipali,
                <br />
                Odisha – 768005
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#08080b]/90 border border-white/10">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-mahindraRed mb-1">
                <Phone className="w-3.5 h-3.5" />
                <span>Direct Phone &amp; Hours</span>
              </div>
              <a
                href={BUSINESS_INFO.contact.telHref}
                className="text-sm font-semibold text-white hover:text-mahindraRed transition-colors block"
              >
                {BUSINESS_INFO.contact.phoneDisplay}
              </a>
              <div className="text-[11px] text-metallicSilver mt-1">
                {BUSINESS_INFO.contact.hours}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#08080b]/90 border border-white/10">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-mahindraRed mb-1">
                <Mail className="w-3.5 h-3.5" />
                <span>Email &amp; Leadership</span>
              </div>
              <a
                href={BUSINESS_INFO.contact.mailtoHref}
                className="text-xs sm:text-sm font-semibold text-white hover:text-mahindraRed transition-colors block truncate"
              >
                {BUSINESS_INFO.contact.email}
              </a>
              <div className="text-[11px] text-metallicSilver mt-1">
                {principal.fullName} &amp; {partner.fullName}
              </div>
            </div>
          </div>

          <div className="pt-1 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md mahindra-btn-outline text-xs sm:text-sm font-semibold uppercase tracking-wider text-white"
            >
              <span>Visit Showroom &amp; Map</span>
              <ArrowRight className="w-4 h-4 text-mahindraRed" />
            </Link>
            <Link
              to="/tractors"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/15 hover:border-white/40 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white"
            >
              <span>Explore Tractors</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
