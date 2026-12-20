import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cog,
  Compass,
  Flame,
  Fuel,
  Gauge,
  Scale,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  TRACTOR_FAMILIES,
  TRACTOR_MODELS,
  type TractorFamily,
  type TractorModel,
} from '../../data/tractors';
import { soundEngine } from '../../utils/soundDesign';

const AUTO_ADVANCE_MS = 2500;

const FAMILY_CUTOUT_MAP: Record<TractorFamily, string> = {
  OJA: '/images/showroom-tractors/showroom-oja-3140-left.webp',
  YUVRAJ: '/images/showroom-tractors/showroom-jivo-365-right.webp',
  JIVO: '/images/showroom-tractors/showroom-jivo-365-right.webp',
  'XP PLUS': '/images/showroom-tractors/showroom-xp575-right.webp',
  'SP PLUS': '/images/showroom-tractors/showroom-sp475-right.webp',
  'YUVO TECH+': '/images/showroom-tractors/showroom-yuvo-575-left.webp',
  ARJUN: '/images/showroom-tractors/showroom-arjun-605-left.webp',
  NOVO: '/images/showroom-tractors/showroom-arjun-605-left.webp',
};

const FAMILY_HEADLINE_MAP: Record<
  TractorFamily,
  { accentWord: string; primaryWord: string }
> = {
  OJA: { accentWord: 'LEAD', primaryWord: 'INNOVATE' },
  YUVRAJ: { accentWord: 'START', primaryWord: 'CULTIVATE' },
  JIVO: { accentWord: 'MANEUVER', primaryWord: 'CONQUER' },
  'XP PLUS': { accentWord: 'PULL', primaryWord: 'OUTLAST' },
  'SP PLUS': { accentWord: 'PERFORM', primaryWord: 'DELIVER' },
  'YUVO TECH+': { accentWord: 'COMMAND', primaryWord: 'EXPLORE' },
  ARJUN: { accentWord: 'POWER', primaryWord: 'DOMINATE' },
  NOVO: { accentWord: 'ENDURE', primaryWord: 'EXCEL' },
};

function getModelCutout(model: TractorModel): string {
  return FAMILY_CUTOUT_MAP[model.family] ?? '/images/showroom-tractors/showroom-yuvo-575-left.webp';
}

function getConveyorTransform(rel: number) {
  if (rel >= 0) {
    const t = Math.min(1, rel);
    const over = Math.max(0, rel - 1);
    const x = t * 235 + over * 175;
    const y = t * -30 - over * 10;
    const scale = 1 - t * 0.42 - over * 0.22;
    const opacity = rel <= 1 ? 1 - t * 0.44 : Math.max(0, 0.56 * (1 - over / 0.72));
    const zIndex = rel < 0.45 ? 24 : 12;
    return { x, y, scale, opacity, zIndex };
  }

  const leftDist = -rel;
  const x = rel * 320;
  const y = -leftDist * 14;
  const scale = Math.max(0.45, 1 - leftDist * 0.42);
  const opacity = Math.max(0, 1 - leftDist * 1.15);
  const zIndex = leftDist < 0.45 ? 24 : 16;
  return { x, y, scale, opacity, zIndex };
}

interface OurTractorsShowcaseProps {
  initialFamily?: TractorFamily | 'ALL';
  onFamilyChange?: (fam: TractorFamily | 'ALL') => void;
}

export function OurTractorsShowcase({
  initialFamily = 'ALL',
  onFamilyChange,
}: OurTractorsShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [familyFilter, setFamilyFilter] = useState<TractorFamily | 'ALL'>(initialFamily);
  const [targetIndex, setTargetIndex] = useState(0);
  const [floatIndex, setFloatIndex] = useState(0);
  const [isSceneActive, setIsSceneActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const targetIdxRef = useRef(0);
  const floatIdxRef = useRef(0);
  const timerEpochRef = useRef(0);
  const [timerEpoch, setTimerEpoch] = useState(0);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (initialFamily !== 'ALL') {
      setFamilyFilter(initialFamily);
      targetIdxRef.current = 0;
      floatIdxRef.current = 0;
      setTargetIndex(0);
      setFloatIndex(0);
    }
  }, [initialFamily]);

  const visibleModels = useMemo(() => {
    if (familyFilter === 'ALL') return TRACTOR_MODELS;
    const filtered = TRACTOR_MODELS.filter((m) => m.family === familyFilter);
    return filtered.length > 0 ? filtered : TRACTOR_MODELS;
  }, [familyFilter]);

  const maxIdx = Math.max(0, visibleModels.length - 1);

  const commitTargetIndex = useCallback(
    (nextIdx: number, resetAutoTimer = true) => {
      const clamped = Math.max(0, Math.min(maxIdx, nextIdx));
      targetIdxRef.current = clamped;
      setTargetIndex(clamped);
      if (reducedMotion) {
        floatIdxRef.current = clamped;
        setFloatIndex(clamped);
      }
      if (resetAutoTimer) {
        timerEpochRef.current += 1;
        setTimerEpoch(timerEpochRef.current);
      }
    },
    [maxIdx, reducedMotion]
  );

  // Observe whether Scene 4 is active in viewport (without restarting index on minor scroll movements)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsSceneActive(entry.isIntersecting);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth fixed-duration (650ms) cubic conveyor interpolation towards targetIndex
  useEffect(() => {
    if (reducedMotion) return;
    const startVal = floatIdxRef.current;
    const endVal = targetIdxRef.current;
    if (Math.abs(endVal - startVal) < 0.001) {
      floatIdxRef.current = endVal;
      setFloatIndex(endVal);
      return;
    }

    const duration = 650;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const nextFloat = startVal + (endVal - startVal) * eased;
      floatIdxRef.current = nextFloat;
      setFloatIndex(nextFloat);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        floatIdxRef.current = endVal;
        setFloatIndex(endVal);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetIndex, reducedMotion]);

  // Automatic 4.5-second presentation loop once Scene 4 is active
  useEffect(() => {
    if (!isSceneActive || reducedMotion || maxIdx <= 0) return;

    let timerId = 0;
    // Wait until frame paints before counting the 4.5s presentation window
    const rafId = requestAnimationFrame(() => {
      timerId = window.setTimeout(() => {
        const next = targetIdxRef.current >= maxIdx ? 0 : targetIdxRef.current + 1;
        commitTargetIndex(next, true);
      }, AUTO_ADVANCE_MS);
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [isSceneActive, reducedMotion, maxIdx, targetIndex, timerEpoch, commitTargetIndex]);

  // Synchronized Keyboard Navigation (Right Arrow = +1 tractor, Left Arrow = -1 tractor)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;

      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (
        activeTag === 'input' ||
        activeTag === 'textarea' ||
        activeTag === 'select' ||
        (document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        return;
      }

      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
      if (!inView) return;

      e.preventDefault();
      // Single tractor per keypress + prevent rapid queued skipping mid-transition
      if (e.repeat) return;
      if (Math.abs(floatIdxRef.current - targetIdxRef.current) > 0.72) return;

      soundEngine.playMechanicalClick();
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      commitTargetIndex(targetIdxRef.current + delta, true);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commitTargetIndex]);

  const activeIndex = Math.max(0, Math.min(maxIdx, targetIndex));
  const activeModel = visibleModels[activeIndex] ?? visibleModels[0];
  const headlineWords = FAMILY_HEADLINE_MAP[activeModel.family];
  const percent = maxIdx > 0 ? Math.round((activeIndex / maxIdx) * 100) : 100;

  const stepModel = useCallback(
    (delta: 1 | -1) => {
      if (maxIdx <= 0) return;
      if (Math.abs(floatIdxRef.current - targetIdxRef.current) > 0.32) return;
      soundEngine.playMechanicalClick();
      commitTargetIndex(targetIdxRef.current + delta, true);
    },
    [maxIdx, commitTargetIndex]
  );

  const selectModelIndex = (idx: number) => {
    if (maxIdx <= 0) return;
    soundEngine.playMechanicalClick();
    commitTargetIndex(idx, true);
  };

  const handleFamilySelect = (fam: TractorFamily | 'ALL') => {
    soundEngine.playMechanicalClick();
    setFamilyFilter(fam);
    targetIdxRef.current = 0;
    floatIdxRef.current = 0;
    setTargetIndex(0);
    setFloatIndex(0);
    timerEpochRef.current += 1;
    setTimerEpoch(timerEpochRef.current);
    onFamilyChange?.(fam);
  };

  // Keep active model pill centered horizontally
  useEffect(() => {
    const container = pillsRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLButtonElement>(`[data-idx="${activeIndex}"]`);
    if (activeBtn) {
      const targetLeft =
        activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeIndex, familyFilter]);

  const featureIcons = [Gauge, Wrench, ShieldCheck];

  return (
    <section
      id="our-tractors"
      ref={containerRef}
      aria-label="Our Tractors — Mahindra Lineup Showcase"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const dx = endX - touchStartX.current;
        if (Math.abs(dx) > 48) {
          stepModel(dx < 0 ? 1 : -1);
        }
        touchStartX.current = null;
      }}
      className="relative w-full min-h-screen overflow-hidden bg-[#090708] text-white border-t border-white/10 pt-24 pb-8 flex flex-col justify-between"
    >
      {/* Signature Warm Dark-to-Crimson Radial Floor Studio Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 52% at 54% 72%, rgba(227, 24, 55, 0.36) 0%, rgba(155, 22, 16, 0.18) 38%, rgba(10, 7, 8, 0.94) 76%, #080708 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 w-[560px] sm:w-[760px] h-[160px] rounded-full blur-[70px] opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 48, 42, 0.52) 0%, rgba(227, 24, 55, 0.15) 60%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-4">
        {/* TOP BAR: SERIES FILTER + MODEL SELECTOR PILLS */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-mahindraRed mr-1.5 whitespace-nowrap">
              Our Tractors · {String(activeIndex + 1).padStart(2, '0')}/
              {String(visibleModels.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => handleFamilySelect('ALL')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap transition-all ${
                familyFilter === 'ALL'
                  ? 'bg-mahindraRed text-white'
                  : 'bg-white/[0.06] text-metallicSilver hover:text-white border border-white/10'
              }`}
            >
              All ({TRACTOR_MODELS.length})
            </button>
            {TRACTOR_FAMILIES.map((fam) => (
              <button
                key={fam.id}
                type="button"
                onClick={() => handleFamilySelect(fam.id)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap transition-all ${
                  familyFilter === fam.id
                    ? 'bg-mahindraRed text-white'
                    : 'bg-white/[0.06] text-metallicSilver hover:text-white border border-white/10'
                }`}
              >
                {fam.label}
              </button>
            ))}
          </div>

          {/* Horizontal Scrollable Model Selector Pills */}
          <div className="flex items-center gap-2 w-full xl:w-auto xl:max-w-[520px]">
            <button
              type="button"
              onClick={() => stepModel(-1)}
              disabled={activeIndex === 0}
              aria-label="Previous Mahindra tractor"
              className="w-8 h-8 rounded-full bg-white/[0.07] hover:bg-mahindraRed disabled:opacity-35 disabled:hover:bg-white/[0.07] border border-white/15 flex items-center justify-center shrink-0 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={pillsRef}
              className="relative flex items-center gap-2 overflow-x-auto no-scrollbar py-1 flex-1"
            >
              {visibleModels.map((model, idx) => {
                const isActive = idx === activeIndex;
                return (
                    <button
                      key={model.id}
                      type="button"
                      data-idx={idx}
                      onClick={() => selectModelIndex(idx)}
                      style={isActive ? { color: '#0b090a' } : undefined}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                        isActive
                          ? 'bg-white text-[#0b090a] shadow-[0_6px_24px_rgba(255,255,255,0.22)]'
                          : 'bg-white/[0.08] hover:bg-white/[0.16] text-white/80 border border-white/10'
                      }`}
                    >
                      {model.name.replace('Mahindra ', '')}
                    </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => stepModel(1)}
              disabled={activeIndex >= maxIdx}
              aria-label="Next Mahindra tractor"
              className="w-8 h-8 rounded-full bg-white/[0.07] hover:bg-mahindraRed disabled:opacity-35 disabled:hover:bg-white/[0.07] border border-white/15 flex items-center justify-center shrink-0 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* MAIN 3-COLUMN STAGE: LEFT GLASS PANEL | FIXED-CONTINUITY 575 DI & CONVEYOR | RIGHT CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center my-auto">
          {/* LEFT INFORMATION GLASS PANEL */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="rounded-3xl bg-white/[0.045] backdrop-blur-xl border border-white/12 p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/85">
                BUILT TO
              </div>
              <div className="font-display font-black uppercase text-3xl sm:text-4xl text-mahindraRed leading-none mt-0.5">
                {headlineWords.accentWord}
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/85 mt-2">
                READY TO
              </div>
              <h2 className="font-display font-black uppercase text-4xl sm:text-5xl text-white leading-[0.94] mt-0.5">
                {headlineWords.primaryWord}
              </h2>

              <div className="mt-3.5 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-mahindraRed">
                <span>{activeModel.name}</span>
                <span className="text-white/40">·</span>
                <span className="text-white/80">{activeModel.driveAvailability}</span>
              </div>

              <p className="mt-2 text-xs sm:text-sm text-metallicSilver leading-relaxed line-clamp-3">
                {activeModel.tagline} {activeModel.overview}
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to={`/tractors/${activeModel.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-full bg-mahindraRed hover:bg-red-600 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-[0_10px_30px_rgba(227,24,55,0.42)] transition-all"
                >
                  <span>Explore {activeModel.name.replace('Mahindra ', '')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={`/compare?a=${activeModel.id}&b=575-di-xp-plus`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-6 rounded-full border border-white/20 hover:border-white/45 bg-white/[0.02] hover:bg-white/[0.06] text-white/90 text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <Scale className="w-3.5 h-3.5 text-mahindraRed" />
                  <span>Compare Specifications</span>
                </Link>
              </div>

              {/* Bottom HP / Displacement Summary */}
              <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-mahindraRed/20 border border-mahindraRed/45 flex items-center justify-center shrink-0">
                    <Flame className="w-4 h-4 text-mahindraRed" />
                  </div>
                  <div>
                    <div className="font-display font-black text-2xl text-white leading-none">
                      {activeModel.hp}
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-metallicSilver mt-0.5">
                      Power Class
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display font-bold text-lg text-white leading-none">
                    {activeModel.ptoPower}
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-metallicSilver mt-0.5">
                    PTO Output
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER STAGE: ORIGINAL TRACTORS SIDE-BY-SIDE AUTO CONVEYOR */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative flex items-center justify-center h-[280px] sm:h-[360px] lg:h-[420px]">
            <button
              type="button"
              onClick={() => stepModel(-1)}
              disabled={activeIndex === 0}
              aria-label="Move to previous tractor model"
              className="hidden sm:flex absolute left-0 z-30 w-10 h-10 rounded-full bg-black/55 hover:bg-mahindraRed disabled:opacity-30 border border-white/20 backdrop-blur-md items-center justify-center text-white transition-all shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative w-full h-full flex items-center justify-center sm:-translate-x-5">
              {visibleModels.map((model, idx) => {
                const rel = idx - floatIndex;
                if (Math.abs(rel) > 1.75) return null;

                const { x, y, scale, opacity, zIndex } = getConveyorTransform(rel);
                if (opacity <= 0.01) return null;

                return (
                  <div
                    key={model.id}
                    onClick={() => {
                      if (Math.abs(rel) > 0.35) selectModelIndex(idx);
                    }}
                    style={{
                      zIndex,
                      opacity,
                      transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                    }}
                    className={`absolute inset-0 flex items-center justify-center will-change-transform ${
                      Math.abs(rel) > 0.35 ? 'cursor-pointer' : 'pointer-events-none'
                    }`}
                  >
                    <div className="relative w-full max-w-[500px] flex flex-col items-center">
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-3 w-[76%] h-9 rounded-full blur-xl opacity-85"
                        style={{
                          background:
                            'radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, transparent 72%)',
                        }}
                      />
                      <img
                        src={getModelCutout(model)}
                        alt={model.name}
                        draggable={false}
                        className="relative z-10 w-full max-h-[265px] sm:max-h-[340px] lg:max-h-[395px] object-contain drop-shadow-[0_26px_38px_rgba(0,0,0,0.92)] select-none"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => stepModel(1)}
              disabled={activeIndex >= maxIdx}
              aria-label="Move to next tractor model"
              className="hidden sm:flex absolute right-0 z-30 w-10 h-10 rounded-full bg-black/55 hover:bg-mahindraRed disabled:opacity-30 border border-white/20 backdrop-blur-md items-center justify-center text-white transition-all shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* RIGHT SIDE: 3 STACKED MODEL FEATURE HIGHLIGHTS */}
          <div className="lg:col-span-3 order-3 flex flex-col gap-3">
            {activeModel.features.slice(0, 3).map((feat, idx) => {
              const Icon = featureIcons[idx % featureIcons.length];
              return (
                <div
                  key={`${activeModel.id}-${idx}`}
                  className="rounded-2xl bg-white/[0.045] hover:bg-white/[0.075] border border-white/10 backdrop-blur-xl p-4 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-mahindraRed/20 border border-mahindraRed/45 flex items-center justify-center mb-2">
                    <Icon className="w-3.5 h-3.5 text-mahindraRed" />
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white leading-snug">
                    {feat}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM VERIFIED SPEC BAR + AUTO-SHOWCASE INDICATOR */}
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl px-4 py-3">
            <div className="flex items-start gap-2.5">
              <Cog className="w-4 h-4 text-mahindraRed shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">
                  {activeModel.engineCapacity}
                </div>
                <div className="text-[11px] text-metallicSilver truncate">
                  {activeModel.cylinders}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Gauge className="w-4 h-4 text-mahindraRed shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">
                  {activeModel.maxTorque}
                </div>
                <div className="text-[11px] text-metallicSilver truncate">
                  Rated @ {activeModel.ratedRpm}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Compass className="w-4 h-4 text-mahindraRed shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">
                  {activeModel.transmission}
                </div>
                <div className="text-[11px] text-metallicSilver truncate">
                  {activeModel.clutch}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Fuel className="w-4 h-4 text-mahindraRed shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">
                  {activeModel.hydraulics}
                </div>
                <div className="text-[11px] text-metallicSilver truncate">
                  Fuel: {activeModel.fuelTank} · {activeModel.warranty}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <div className="flex-1 h-[2px] rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-mahindraRed via-[#ff3a54] to-mahindraRed transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-metallicSilver whitespace-nowrap">
              Auto Showcase (2.5s) · Press ← / → Arrows · {activeIndex + 1}/{visibleModels.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
