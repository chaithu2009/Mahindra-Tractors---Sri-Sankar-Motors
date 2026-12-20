import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Settings, ShieldCheck, Tractor } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { soundEngine } from '../../utils/soundDesign';

const HERO_AUTO_ADVANCE_MS = 2500;
const HERO_TRANSITION_MS = 650;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  line1: string;
  line2: string;
  line3: string;
  tagline: string;
  modelLabel: string;
  image: string;
  linkTo: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'yuvo-tech-575',
    eyebrow: 'MAHINDRA TRACTORS',
    line1: 'POWERING',
    line2: 'PROSPERITY',
    line3: 'TOGETHER',
    tagline: 'For a Better Tomorrow',
    modelLabel: 'Yuvo Tech+ 575 DI · 47 HP · 4WD & 2WD',
    image: '/images/hero-yuvo-tech-575.jpg',
    linkTo: '/tractors',
  },
  {
    id: '575-di-xp-plus',
    eyebrow: 'MAHINDRA TRACTORS',
    line1: 'POWERING',
    line2: 'PROSPERITY',
    line3: 'TOGETHER',
    tagline: 'Mahindra Tractors · For a Better Tomorrow',
    modelLabel: 'Mahindra 575 DI XP Plus · 47 HP · 207 Nm Torque',
    image: '/images/hero-575-di.jpg',
    linkTo: '/tractors/575-di-xp-plus',
  },
  {
    id: 'arjun-novo-605',
    eyebrow: 'SRI SANKAR MOTORS · MANESWAR',
    line1: 'POWERING',
    line2: 'PROSPERITY',
    line3: 'TOGETHER',
    tagline: '23+ Years of Authorized Mahindra Excellence',
    modelLabel: 'Arjun Novo 605 DI-i · 57 HP · 2,200 kg Lift',
    image: '/images/hero-yuvo-tech-575.jpg',
    linkTo: '/tractors/arjun-novo-605-di-i',
  },
];

export function MahindraHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [targetVirtual, setTargetVirtual] = useState(0);
  const [floatVirtual, setFloatVirtual] = useState(0);
  const [isHeroActive, setIsHeroActive] = useState(true);
  const [timerEpoch, setTimerEpoch] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const targetVirtualRef = useRef(0);
  const floatVirtualRef = useRef(0);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const count = HERO_SLIDES.length;
  const activeSlideIdx = ((targetVirtual % count) + count) % count;
  const slide = HERO_SLIDES[activeSlideIdx];

  const commitTargetVirtual = useCallback(
    (nextVirtual: number) => {
      targetVirtualRef.current = nextVirtual;
      setTargetVirtual(nextVirtual);
      if (reducedMotion) {
        floatVirtualRef.current = nextVirtual;
        setFloatVirtual(nextVirtual);
      }
      setTimerEpoch((prev) => prev + 1);
    },
    [reducedMotion]
  );

  // Track whether Scene 1 is active in viewport (matches Scene 4 IntersectionObserver pattern)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsHeroActive(entry.isIntersecting);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Fixed-duration (650ms) cubic ease-out horizontal transition matching Scene 4
  useEffect(() => {
    if (reducedMotion) return;
    const startVal = floatVirtualRef.current;
    const endVal = targetVirtualRef.current;
    if (Math.abs(endVal - startVal) < 0.001) {
      floatVirtualRef.current = endVal;
      setFloatVirtual(endVal);
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / HERO_TRANSITION_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      const nextFloat = startVal + (endVal - startVal) * eased;
      floatVirtualRef.current = nextFloat;
      setFloatVirtual(nextFloat);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        floatVirtualRef.current = endVal;
        setFloatVirtual(endVal);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetVirtual, reducedMotion]);

  // Automatic 2.5-second loop across all 3 existing phases matching Scene 4 timing
  useEffect(() => {
    if (!isHeroActive || reducedMotion) return;

    let timerId = 0;
    const rafId = requestAnimationFrame(() => {
      timerId = window.setTimeout(() => {
        commitTargetVirtual(targetVirtualRef.current + 1);
      }, HERO_AUTO_ADVANCE_MS);
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [isHeroActive, reducedMotion, targetVirtual, timerEpoch, commitTargetVirtual]);

  const handleSelectPhase = (idx: number) => {
    soundEngine.playMechanicalClick();
    const currIdx = ((targetVirtualRef.current % count) + count) % count;
    if (idx === currIdx) {
      setTimerEpoch((prev) => prev + 1);
      return;
    }
    const forwardDelta = (idx - currIdx + count) % count;
    const stepDelta = forwardDelta <= count / 2 ? forwardDelta : forwardDelta - count;
    commitTargetVirtual(targetVirtualRef.current + stepDelta);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    });
  };

  const scrollToTarget = (id: string) => {
    soundEngine.playMechanicalClick();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Mahindra Tractors Flagship Hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative min-h-screen w-full overflow-hidden bg-[#050506] pt-[72px] flex items-center"
    >
      {/* Full-Bleed Photorealistic Studio Tractor Backdrop (Side-by-Side Conveyor Transition) */}
      <div
        className="absolute inset-0 will-change-transform transition-transform duration-300 ease-out"
        style={{
          transform: reducedMotion
            ? 'none'
            : `translate3d(${pointer.x * -10}px, ${pointer.y * -6}px, 0) scale(1.02)`,
        }}
      >
        {HERO_SLIDES.map((item, idx) => {
          let rel = (((idx - floatVirtual) % count) + count) % count;
          if (rel > count / 2) rel -= count;

          const opacity = clamp01(1 - Math.abs(rel) * 1.18);
          if (opacity <= 0.005) return null;

          return (
            <img
              key={item.id}
              src={item.image}
              alt={item.modelLabel}
              draggable={false}
              style={{
                opacity,
                transform: `translate3d(${rel * 22}%, 0, 0) scale(${1 + Math.abs(rel) * 0.03})`,
              }}
              className="absolute inset-0 w-full h-full object-cover object-[72%_52%] sm:object-[68%_50%] will-change-transform select-none"
            />
          );
        })}

        {/* Seamless Left & Bottom Vignette for Clean Typography Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050506] via-[#050506]/65 via-[34%] to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-[#050506]/55"
        />
      </div>

      {/* Left-Side Typography & CTA (Exact Reference Composition) */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
        <div className="max-w-xl">
          <div className="text-[11px] sm:text-xs font-mono tracking-[0.32em] text-metallicSilver uppercase mb-4">
            {slide.eyebrow}
          </div>

          <h1 className="font-display font-black uppercase tracking-[-0.025em] leading-[0.94] text-4xl sm:text-6xl lg:text-[66px]">
            <span className="block text-white">{slide.line1}</span>
            <span className="block text-white">{slide.line2}</span>
            <span className="block text-mahindraRed">{slide.line3}</span>
          </h1>

          {/* Signature Red Accent Bar */}
          <div className="mt-5 mb-4 w-16 h-[2.5px] bg-mahindraRed rounded-full" />

          <p className="text-base sm:text-xl text-white/90 font-normal tracking-wide">
            {slide.tagline}
          </p>

          <p className="mt-2 text-xs font-mono uppercase tracking-[0.18em] text-metallicSilver">
            {slide.modelLabel} · {BUSINESS_INFO.companyName}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={slide.linkTo}
              onClick={() => soundEngine.playMechanicalClick()}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-md mahindra-btn-outline text-sm font-medium text-white tracking-wide"
            >
              <span>Explore Range</span>
              <ArrowRight className="w-4 h-4 text-mahindraRed" />
            </Link>

            <Link
              to="/contact#enquiry"
              onClick={() => soundEngine.playMechanicalClick()}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-white/15 hover:border-white/40 bg-black/45 text-sm font-medium text-white/85 hover:text-white transition-colors"
            >
              <span>Enquire Now</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom-Left 3 Interactive Underscore Phase Indicators (Auto-Synced + Manual Control) */}
      <div className="absolute bottom-7 left-5 sm:left-10 lg:left-14 z-20 flex items-center gap-3">
        {HERO_SLIDES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectPhase(idx)}
            aria-label={`Show ${item.modelLabel}`}
            aria-pressed={activeSlideIdx === idx}
            className={`h-[3px] rounded-full transition-all duration-300 ${
              activeSlideIdx === idx
                ? 'w-11 bg-mahindraRed shadow-[0_0_12px_rgba(227,24,55,0.9)]'
                : 'w-9 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* Far-Right 3 Floating Circular Side Navigation Icons (Matches Reference Images) */}
      <div className="hidden sm:flex flex-col gap-3.5 absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          onClick={() => scrollToTarget('tractor-showcase')}
          title="Flagship Tractor Range"
          aria-label="Jump to Flagship Tractor Showcase"
          className="w-11 h-11 rounded-full bg-black/65 hover:bg-mahindraRed border border-white/25 hover:border-mahindraRed backdrop-blur-md flex items-center justify-center text-white transition-all shadow-lg"
        >
          <Tractor className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollToTarget('dealership-trust')}
          title="Sri Sankar Motors — 23+ Years Trust"
          aria-label="Jump to Dealership Trust & Showroom"
          className="w-11 h-11 rounded-full bg-black/65 hover:bg-mahindraRed border border-white/25 hover:border-mahindraRed backdrop-blur-md flex items-center justify-center text-white transition-all shadow-lg"
        >
          <ShieldCheck className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollToTarget('engineering-scroll')}
          title="Mechanical Engineering & Innovation"
          aria-label="Jump to Mechanical Engineering Scroll Section"
          className="w-11 h-11 rounded-full bg-black/65 hover:bg-mahindraRed border border-white/25 hover:border-mahindraRed backdrop-blur-md flex items-center justify-center text-white transition-all shadow-lg"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
