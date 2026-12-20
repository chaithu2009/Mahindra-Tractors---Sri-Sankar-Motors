import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Tractor575Canvas,
  type AssemblyId,
  type CalloutScreenPoint,
} from './Tractor5753D';
import { MECHANICAL_ASSEMBLIES } from './tractor3DConfig';

gsap.registerPlugin(ScrollTrigger);

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

interface CanvasErrorState {
  hasError: boolean;
}

class TractorCanvasBoundary extends Component<{ children: ReactNode }, CanvasErrorState> {
  state: CanvasErrorState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <img
            src="/images/reconstruction/parts/tractor-complete.png"
            alt="Mahindra 575 DI"
            className="w-[82vw] max-w-[960px] h-auto object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.9)]"
          />
        </div>
      );
    }
    return this.props.children;
  }
}

function createRefRecord<T>(): Record<AssemblyId, T | null> {
  return {
    bonnet: null,
    cooling: null,
    frontAxle: null,
    engine: null,
    operator: null,
    hydraulics: null,
    transmission: null,
  };
}

export function MahindraEngineeringScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [activeCanvas, setActiveCanvas] = useState(true);
  const [canvasReady, setCanvasReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const svgLineRefs = useRef<Record<AssemblyId, SVGLineElement | null>>(createRefRecord());
  const svgDotRefs = useRef<Record<AssemblyId, SVGCircleElement | null>>(createRefRecord());
  const cardRefs = useRef<Record<AssemblyId, HTMLDivElement | null>>(createRefRecord());

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) {
      progressRef.current = 1;
      setPhaseProgress(1);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.12,
      onUpdate: (self) => {
        const p = clamp01(self.progress);
        progressRef.current = p;
        setPhaseProgress(p);
      },
    });

    const prewarm = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onEnter: () => setActiveCanvas(true),
      onEnterBack: () => setActiveCanvas(true),
    });

    return () => {
      trigger.kill();
      prewarm.kill();
    };
  }, []);

  const handleUpdateCallouts = useCallback(
    (points: Record<AssemblyId, CalloutScreenPoint>, explodeAmount: number) => {
      const p = progressRef.current;
      for (const def of MECHANICAL_ASSEMBLIES) {
        const pt = points[def.id];
        const lineEl = svgLineRefs.current[def.id];
        const dotEl = svgDotRefs.current[def.id];
        const cardEl = cardRefs.current[def.id];
        if (!lineEl || !dotEl || !cardEl) continue;

        const revealOpacity =
          explodeAmount > 0.22 && pt?.visible
            ? clamp01((explodeAmount - 0.22) * 2.4) *
              smoothStep(def.staggerStart, def.staggerStart + 0.08, p) *
              (1 - smoothStep(0.68, 0.80, p))
            : 0;

        lineEl.style.opacity = String(revealOpacity);
        dotEl.style.opacity = String(revealOpacity);
        cardEl.style.opacity = String(revealOpacity);

        if (revealOpacity > 0.01 && pt) {
          const axPct = clamp01(pt.x) * 100;
          const ayPct = clamp01(pt.y) * 100;
          lineEl.setAttribute('x1', `${def.boxX}%`);
          lineEl.setAttribute('y1', `${def.boxY}%`);
          lineEl.setAttribute('x2', `${axPct}%`);
          lineEl.setAttribute('y2', `${ayPct}%`);
          dotEl.setAttribute('cx', `${axPct}%`);
          dotEl.setAttribute('cy', `${ayPct}%`);
        }
      }
    },
    []
  );

  const p = reducedMotion ? 1 : clamp01(phaseProgress);
  const spread = smoothStep(0.16, 0.46, p) * (1 - smoothStep(0.56, 0.86, p));
  const titleOpacity = 1 - spread * 0.72;
  const opExplodedMob = smoothStep(0.24, 0.34, p) * (1 - smoothStep(0.68, 0.80, p));

  return (
    <section
      id="engineering-scroll"
      ref={containerRef}
      aria-label="Mahindra 575 DI Perfection Showcase & 3D Exploded Assembly"
      className="relative h-[480vh] bg-[#040405] text-white border-t border-white/10"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#040405]">
        {/* ================================================================
            EXACT REFERENCE BACKGROUND COMPOSITION (z-10, Behind the 3D Tractor)
            1. Oversized "Unleash the Power of Perfection" Display Type
            2. Vibrant Crimson Horizontal Horizon Band
            3. Studio Floor Reflection Underglow
           ================================================================ */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {/* Solid Crimson Red Horizontal Band behind Tractor */}
          <div
            className="absolute inset-x-0 top-[44.5%] h-[15%] sm:top-[42.5%] sm:h-[20%] md:top-[41.5%] md:h-[24.5%]"
            style={{
              background:
                'linear-gradient(90deg, #b80615 0%, #e40a1d 48%, #e40a1d 65%, #a80613 100%)',
              boxShadow: '0 0 90px 18px rgba(227, 24, 55, 0.35)',
            }}
          />

          {/* Reflective Crimson Underglow Along Dark Glossy Studio Floor */}
          <div
            className="absolute inset-x-0 bottom-0 h-[34%]"
            style={{
              background:
                'radial-gradient(ellipse 56% 65% at 52% 28%, rgba(227, 24, 55, 0.45) 0%, rgba(90, 6, 14, 0.25) 45%, rgba(4, 4, 5, 0.96) 88%)',
            }}
          />

          {/* Oversized Reference Typography Positioned Directly Behind Upper Tractor */}
          <div
            style={{ opacity: titleOpacity }}
            className="absolute inset-x-0 top-[18%] sm:top-[20%] flex flex-col items-center justify-center px-4 select-none"
          >
            <div className="w-full max-w-[1160px] mx-auto pl-2 sm:pl-6">
              <div className="italic font-sans font-medium text-base sm:text-2xl md:text-[26px] text-white/90 tracking-wide mb-0.5 sm:-mb-2">
                Unleash the Power of
              </div>
              <div
                className="font-display font-bold tracking-[-0.025em] leading-[0.88] text-[15vw] sm:text-[13vw] lg:text-[152px]"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.48) 0%, rgba(205,210,220,0.28) 55%, rgba(120,124,132,0.06) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Perfection
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            FOREGROUND 3D LAYERED PHOTOREALISTIC TRACTOR (z-20)
           ================================================================ */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {!canvasReady && (
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src="/images/reconstruction/parts/tractor-complete.png"
                alt="Mahindra 575 DI"
                className="w-[82vw] max-w-[980px] h-auto object-contain"
              />
            </div>
          )}
          {activeCanvas ? (
            <TractorCanvasBoundary>
              <Tractor575Canvas
                progressRef={progressRef}
                onUpdateCallouts={handleUpdateCallouts}
                onReady={() => setCanvasReady(true)}
              />
            </TractorCanvasBoundary>
          ) : null}
        </div>

        {/* ================================================================
            EXPLODED VIEW CONNECTOR LINES & CALLOUTS (z-30, Mid-Scroll Only)
           ================================================================ */}
        <svg
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-30"
        >
          {MECHANICAL_ASSEMBLIES.map((def) => (
            <g key={`svg-${def.id}`}>
              <line
                ref={(el) => {
                  svgLineRefs.current[def.id] = el;
                }}
                x1="50%"
                y1="50%"
                x2="50%"
                y2="50%"
                stroke="rgba(255, 210, 160, 0.85)"
                strokeWidth="1.25"
                style={{ opacity: 0 }}
              />
              <circle
                ref={(el) => {
                  svgDotRefs.current[def.id] = el;
                }}
                cx="50%"
                cy="50%"
                r="4"
                fill="#E31837"
                stroke="#ffffff"
                strokeWidth="1.5"
                style={{ opacity: 0 }}
              />
            </g>
          ))}
        </svg>

        <div className="hidden md:block pointer-events-none absolute inset-0 z-30">
          {MECHANICAL_ASSEMBLIES.map((def) => (
            <div
              key={def.id}
              ref={(el) => {
                cardRefs.current[def.id] = el;
              }}
              style={{
                left: `${def.boxX}%`,
                top: `${def.boxY}%`,
                transform: 'translate(-50%, -50%)',
                opacity: 0,
              }}
              className="absolute bg-[#0c0a0c]/88 backdrop-blur-md border border-white/15 px-3.5 py-2 max-w-[235px] shadow-2xl"
            >
              <span className="absolute -top-px -left-px w-2 h-2 border-t border-l border-[#ffbe78]" />
              <span className="absolute -top-px -right-px w-2 h-2 border-t border-r border-[#ffbe78]" />
              <span className="absolute -bottom-px -left-px w-2 h-2 border-b border-l border-[#ffbe78]" />
              <span className="absolute -bottom-px -right-px w-2 h-2 border-b border-r border-[#ffbe78]" />

              <div className="text-[11px] font-display font-bold uppercase tracking-wider text-white leading-tight">
                {def.label}
              </div>
              <div className="text-[10px] font-mono text-white/75 mt-0.5 leading-snug">
                {def.description}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Compact Horizontal Label Tray (Clear above tractor) */}
        {opExplodedMob > 0.05 && (
          <div
            style={{ opacity: opExplodedMob }}
            className="md:hidden pointer-events-auto absolute top-20 inset-x-3 z-30 flex items-stretch gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {MECHANICAL_ASSEMBLIES.map((def) => {
              const vis = smoothStep(def.staggerStart, def.staggerStart + 0.08, p);
              if (vis < 0.05) return null;
              return (
                <div
                  key={`mob-${def.id}`}
                  style={{ opacity: vis }}
                  className="shrink-0 w-[195px] bg-[#0d0c0e]/90 border border-[#ffbe78]/40 px-2.5 py-1.5 rounded-lg text-[10px] font-mono text-white shadow-lg"
                >
                  <div className="font-bold text-[#ffbe78] uppercase">{def.label}</div>
                  <div className="text-white/80 leading-tight mt-0.5 line-clamp-2">
                    {def.description}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ================================================================
            EXACT REFERENCE CORNER UI (Left Glowing CTA + Right Editorial Copy)
           ================================================================ */}
        <div className="absolute bottom-8 sm:bottom-12 left-6 sm:left-12 lg:left-20 z-30">
          <Link
            to="/tractors"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#eb1324] hover:bg-[#ff1b2e] text-white font-sans font-semibold text-sm sm:text-base tracking-wide shadow-[0_0_32px_rgba(235,19,36,0.78)] transition-all"
          >
            Explore Models
          </Link>
        </div>

        <div className="hidden sm:block pointer-events-none absolute bottom-8 sm:bottom-11 right-6 sm:right-12 lg:right-20 z-30 max-w-md text-right">
          <p className="text-xs sm:text-[15px] text-white/85 leading-relaxed font-sans drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Experience a fusion of raw power, cutting-edge technology, and timeless luxury—crafted
            for those who demand more than just a drive.
          </p>
        </div>
      </div>
    </section>
  );
}
