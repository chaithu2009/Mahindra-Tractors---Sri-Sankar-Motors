import { Component, lazy, Suspense, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Scale, Tractor, Volume2, VolumeX, X } from 'lucide-react';
import { TRACTOR_MODELS } from '../../data/tractors';
import { soundEngine } from '../../utils/soundDesign';
import { SHOWROOM_TRACTORS } from './showroomTractors';
import type { ShowroomAnchorKey, ShowroomProjectedAnchors } from './ShowroomWalkthrough3D';

// Code-split: the heavy three.js showroom bundle loads only when Scene 2 is near the viewport.
const ShowroomWalkthrough3D = lazy(() =>
  import('./ShowroomWalkthrough3D').then((m) => ({ default: m.ShowroomWalkthrough3D }))
);

const SEQUENCE_DURATION_MS = 9500;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

interface CanvasBoundaryState {
  hasError: boolean;
}

class ShowroomCanvasBoundary extends Component<{ children: ReactNode }, CanvasBoundaryState> {
  state: CanvasBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full relative bg-[#0b0c10]">
          <img
            src="/images/showroom/dealership-cinematic.jpg"
            alt="Sri Sankar Motors Dunguripali Mahindra Tractors Showroom"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-black/30 to-[#060608]/50" />
        </div>
      );
    }
    return this.props.children;
  }
}

interface FlowPanelSpec {
  key: ShowroomAnchorKey;
  title: string;
  offsetY: number;
}

const FLOW_PANEL_LAYOUT: FlowPanelSpec[] = [
  { key: 'engine', title: 'ENGINE & POWER', offsetY: 22 },
  { key: 'transmission', title: 'TRANSMISSION & DRIVE', offsetY: 41 },
  { key: 'hydraulics', title: 'HYDRAULICS & PTO', offsetY: 60 },
  { key: 'fuelFeatures', title: 'FUEL & HIGHLIGHTS', offsetY: 79 },
];

export function MahindraProductShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const walkPRef = useRef(0);
  const hasTriggeredRef = useRef(false);

  const [animProgress, setAnimProgress] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [nearView, setNearView] = useState(false);
  const [isActiveInView, setIsActiveInView] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [ambienceOn, setAmbienceOn] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const lineRefs = useRef<Record<ShowroomAnchorKey, SVGLineElement | null>>({
    engine: null,
    transmission: null,
    hydraulics: null,
    fuelFeatures: null,
  });
  const dotRefs = useRef<Record<ShowroomAnchorKey, SVGCircleElement | null>>({
    engine: null,
    transmission: null,
    hydraulics: null,
    fuelFeatures: null,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) {
      walkPRef.current = 1;
      setAnimProgress(1);
    }
  }, []);

  // Automatically start Scene 2 sequence once user scrolls into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const pre = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearView(true);
          pre.disconnect();
        }
      },
      { rootMargin: '120% 0px' }
    );
    pre.observe(el);
    return () => pre.disconnect();
  }, []);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsActiveInView(entry.isIntersecting);
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatic smooth timeline controller (0 -> 1 over ~9.5s) running once upon first entry
  useEffect(() => {
    if (!hasStarted) return;
    if (reducedMotion) {
      setAnimProgress(1);
      walkPRef.current = 1;
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const next = clamp01(elapsed / SEQUENCE_DURATION_MS);
      setAnimProgress(next);
      if (next < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasStarted, reducedMotion]);

  // Allow Escape key to restore normal 6-tractor showroom
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedId) {
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'default';
    };
  }, []);

  const selectedTractor = selectedId
    ? SHOWROOM_TRACTORS.find((t) => t.id === selectedId)
    : undefined;
  const selectedFullSpec = selectedTractor
    ? TRACTOR_MODELS.find((m) => m.id === selectedTractor.id)
    : undefined;

  const panelAnchorX = selectedTractor?.side === 'left' ? 56 : 44;

  const handleUpdateAnchors = useCallback(
    (anchors: ShowroomProjectedAnchors) => {
      const boxEdgeX = selectedTractor?.side === 'left' ? panelAnchorX - 10.4 : panelAnchorX + 10.4;
      for (const panel of FLOW_PANEL_LAYOUT) {
        const pt = anchors[panel.key];
        const line = lineRefs.current[panel.key];
        const dot = dotRefs.current[panel.key];
        if (!line || !dot) continue;

        if (!pt?.visible || !selectedId) {
          line.style.opacity = '0';
          dot.style.opacity = '0';
          continue;
        }
        const ax = clamp01(pt.x) * 100;
        const ay = clamp01(pt.y) * 100;
        line.setAttribute('x1', `${boxEdgeX}%`);
        line.setAttribute('y1', `${panel.offsetY}%`);
        line.setAttribute('x2', `${ax}%`);
        line.setAttribute('y2', `${ay}%`);
        line.style.opacity = '0.9';
        dot.setAttribute('cx', `${ax}%`);
        dot.setAttribute('cy', `${ay}%`);
        dot.style.opacity = '1';
      }
    },
    [panelAnchorX, selectedId, selectedTractor]
  );

  const handleSelectTractor = useCallback((id: string | null) => {
    if (id) {
      soundEngine.playMechanicalClick();
    }
    setSelectedId(id);
  }, []);

  const toggleAmbience = () => {
    const next = !ambienceOn;
    setAmbienceOn(next);
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.playMetallicReveal();
    }
  };

  const p = reducedMotion ? 1.0 : clamp01(animProgress);

  // Automatic cinematic timeline (no manual scroll required inside Scene 2)
  const opOfficeLogo = smoothStep(0.015, 0.06, p) * (1 - smoothStep(0.19, 0.24, p));
  const laserSweep = smoothStep(0.02, 0.16, p);
  const redAura = smoothStep(0.01, 0.08, p) * (1 - smoothStep(0.42, 0.48, p));

  const opTwinPeaks = smoothStep(0.22, 0.28, p) * (1 - smoothStep(0.43, 0.49, p));
  const logoLaserSweep = smoothStep(0.23, 0.34, p);
  const platinumShine = smoothStep(0.29, 0.43, p);
  const opWordmark = smoothStep(0.30, 0.37, p) * (1 - smoothStep(0.43, 0.49, p));

  // Seamless fade into Dunguripali showroom entrance & smooth camera entry
  const opShowroom = smoothStep(0.44, 0.52, p);
  const walkP = reducedMotion ? 1.0 : clamp01((p - 0.46) / 0.54);
  walkPRef.current = walkP;

  const opExteriorTop = opShowroom * (1 - smoothStep(0.28, 0.44, walkP));
  const opExteriorBottom = opShowroom * (1 - smoothStep(0.26, 0.42, walkP));
  const opInteriorBottom = opShowroom * smoothStep(0.55, 0.78, walkP) * (selectedId ? 0 : 1);

  const hoveredTractor =
    !selectedId && hoveredId ? SHOWROOM_TRACTORS.find((t) => t.id === hoveredId) : undefined;
  const hoveredFullSpec = hoveredTractor
    ? TRACTOR_MODELS.find((m) => m.id === hoveredTractor.id)
    : undefined;

  return (
    <section
      id="tractor-showcase"
      ref={containerRef}
      aria-label="Sri Sankar Motors Dunguripali — Mahindra Digital Showroom"
      className="relative h-screen min-h-[720px] w-full overflow-hidden bg-black text-white"
    >
      {/* 3D DUNGRIPALI SHOWROOM WALKTHROUGH LAYER */}
      <div
        className="absolute inset-0"
        style={{
          opacity: opShowroom,
          pointerEvents: opShowroom > 0.25 ? 'auto' : 'none',
        }}
      >
        <ShowroomCanvasBoundary>
          {nearView ? (
            <Suspense fallback={null}>
              <ShowroomWalkthrough3D
                scrollProgressRef={walkPRef}
                hoveredId={hoveredId}
                selectedId={selectedId}
                active={isActiveInView && opShowroom > 0.005}
                onHover={setHoveredId}
                onSelect={handleSelectTractor}
                onUpdateAnchors={handleUpdateAnchors}
              />
            </Suspense>
          ) : null}
        </ShowroomCanvasBoundary>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,5,8,0.48) 0%, transparent 22%, transparent 70%, rgba(4,5,8,0.72) 100%)',
          }}
        />
      </div>

      {/* Crimson Laser Atmospheric Glow on Black Background */}
      {redAura > 0.004 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            opacity: redAura,
            background:
              'radial-gradient(ellipse 58% 36% at 50% 50%, rgba(215, 16, 36, 0.24) 0%, rgba(70, 5, 12, 0.14) 44%, rgba(0, 0, 0, 0) 76%)',
          }}
        />
      )}

      {/* AUTOMATIC STAGE 1: ORIGINAL DEALERSHIP FASCIA RED LASER REVEAL */}
      {opOfficeLogo > 0.004 && (
        <div
          style={{ opacity: opOfficeLogo }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 sm:px-12 pt-10"
        >
          <div className="relative w-full max-w-4xl">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-3xl blur-3xl"
              style={{
                opacity: 0.35 + laserSweep * 0.45,
                background:
                  'radial-gradient(ellipse at center, rgba(227, 24, 55, 0.42) 0%, transparent 72%)',
              }}
            />

            <div
              className="relative rounded-xl overflow-hidden border border-mahindraRed/45 bg-black shadow-[0_0_80px_rgba(227,24,55,0.28)]"
              style={{ transform: `scale(${0.96 + laserSweep * 0.04})` }}
            >
              <img
                src="/images/showroom/dunguripali-office-sign.jpg"
                alt=""
                aria-hidden="true"
                className="w-full h-auto block opacity-[0.06] grayscale contrast-150"
              />
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${(1 - laserSweep) * 100}% 0 0)` }}
              >
                <img
                  src="/images/showroom/dunguripali-office-sign.jpg"
                  alt="Sri Sankar Motors Dunguripali Original Dealership Signboard"
                  className="w-full h-auto block contrast-[1.06] saturate-[1.08]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-36 pointer-events-none"
                  style={{
                    left: `${laserSweep * 100}%`,
                    transform: 'translateX(-100%)',
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255,90,110,0.22) 60%, rgba(255,220,225,0.55) 100%)',
                  }}
                />
              </div>
              {laserSweep > 0.01 && laserSweep < 0.99 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-[3px] pointer-events-none"
                  style={{
                    left: `${laserSweep * 100}%`,
                    background:
                      'linear-gradient(180deg, rgba(255,140,155,0.2) 0%, #ff2442 50%, rgba(255,140,155,0.2) 100%)',
                    boxShadow: '0 0 18px 4px rgba(227, 24, 55, 0.95)',
                  }}
                />
              )}
            </div>

            <div
              className="mt-6 h-[1.5px] mx-auto bg-gradient-to-r from-transparent via-mahindraRed to-transparent"
              style={{ width: `${Math.max(12, laserSweep * 72)}%` }}
            />
            <div
              className="mt-3 text-center text-[11px] font-mono uppercase tracking-[0.36em] text-white/80"
              style={{ opacity: smoothStep(0.08, 0.14, p) }}
            >
              SRI SANKAR MOTORS · DUNGURIPALI
            </div>
          </div>
        </div>
      )}

      {/* AUTOMATIC STAGE 2: RED LASER -> SILVER-PLATED 3D METALLIC MAHINDRA EMBLEM */}
      {opTwinPeaks > 0.004 && (
        <div
          style={{ opacity: opTwinPeaks }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pt-8"
        >
          <div
            aria-hidden="true"
            className="absolute w-[440px] h-[270px] rounded-full blur-[95px]"
            style={{
              opacity: 0.3 + platinumShine * 0.35,
              background:
                'radial-gradient(circle, rgba(228, 234, 244, 0.28) 0%, rgba(227, 24, 55, 0.12) 55%, transparent 80%)',
            }}
          />

          <div
            className="relative w-52 sm:w-72 md:w-80"
            style={{ transform: `scale(${0.92 + smoothStep(0.22, 0.38, p) * 0.08})` }}
          >
            {/* Dark etched outline revealed progressively by red laser sweep */}
            <div
              className="relative"
              style={{ clipPath: `inset(0 ${(1 - logoLaserSweep) * 100}% 0 0)` }}
            >
              <img
                src="/images/showroom/mahindra-twin-peaks-platinum.webp"
                alt="Official Mahindra Twin Peaks Silver-Plated Metallic Emblem"
                className="w-full h-auto block drop-shadow-[0_14px_40px_rgba(255,255,255,0.2)]"
              />
              {logoLaserSweep > 0.02 && logoLaserSweep < 0.98 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-[2.5px]"
                  style={{
                    left: `${logoLaserSweep * 100}%`,
                    background:
                      'linear-gradient(180deg, rgba(255,100,120,0.15) 0%, #ff1e3c 50%, rgba(255,100,120,0.15) 100%)',
                    boxShadow: '0 0 18px 4px rgba(227, 24, 55, 0.95)',
                  }}
                />
              )}
            </div>

            {/* Polished Chrome Specular Sweep Across Metallic Emblem */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none overflow-hidden"
              style={{
                WebkitMaskImage: 'url(/images/showroom/mahindra-twin-peaks-platinum.webp)',
                maskImage: 'url(/images/showroom/mahindra-twin-peaks-platinum.webp)',
                WebkitMaskSize: '100% 100%',
                maskSize: '100% 100%',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
              }}
            >
              <div
                className="absolute inset-y-0 w-24 mix-blend-screen"
                style={{
                  left: `${-30 + platinumShine * 160}%`,
                  transform: 'skewX(-22deg)',
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.58) 50%, transparent 100%)',
                }}
              />
            </div>
          </div>

          <div
            style={{
              opacity: opWordmark,
              transform: `translateY(${(1 - smoothStep(0.30, 0.37, p)) * 16}px)`,
            }}
            className="mt-7 text-center"
          >
            <div className="font-display font-black lowercase tracking-[0.26em] text-3xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-b from-white via-[#e6e9ef] to-[#98a0ad]">
              mahindra
            </div>
            <div className="mt-3 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
            <div className="mt-2.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.34em] text-[#c8ccd4]">
              DUNGURIPALI SHOWROOM EXPERIENCE
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SELECTED TRACTOR FLOATING FLOW-CHART PANELS (SILVER-WHITE + RED ACCENT)
         ==================================================================== */}
      {selectedId && selectedFullSpec && opShowroom > 0.5 && (
        <>
          {/* Fine Flow-Chart Connecting SVG Lines */}
          <svg
            aria-hidden="true"
            className="hidden md:block pointer-events-none fixed md:absolute inset-0 w-full h-full z-20"
          >
            {FLOW_PANEL_LAYOUT.map((panel) => (
              <g key={`flow-${panel.key}`}>
                <line
                  ref={(el) => {
                    lineRefs.current[panel.key] = el;
                  }}
                  x1="50%"
                  y1="50%"
                  x2="50%"
                  y2="50%"
                  stroke="#E31837"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  style={{ opacity: 0 }}
                />
                <circle
                  ref={(el) => {
                    dotRefs.current[panel.key] = el;
                  }}
                  cx="50%"
                  cy="50%"
                  r="4.5"
                  fill="#E31837"
                  stroke="#f4f6fa"
                  strokeWidth="1.8"
                  style={{ opacity: 0 }}
                />
              </g>
            ))}
          </svg>

          {/* Top Selected Model Banner & Close Button */}
          <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center justify-center gap-3 px-4 py-2 rounded-full bg-[#f5f7fa]/95 border border-mahindraRed/45 shadow-2xl text-[#111318]">
            <span className="w-2 h-2 rounded-full bg-mahindraRed" />
            <span className="text-xs sm:text-sm font-display font-black uppercase tracking-wide">
              {selectedFullSpec.name}
            </span>
            <span className="text-[11px] font-mono font-semibold text-mahindraRed">
              {selectedFullSpec.hp} · {selectedFullSpec.driveAvailability}
            </span>
            <Link
              to={`/tractors/${selectedFullSpec.id}`}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-mahindraRed hover:bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
            >
              <span>Full Specs</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={() => handleSelectTractor(null)}
              aria-label="Return to normal six-tractor showroom"
              className="w-6 h-6 rounded-full bg-black/10 hover:bg-mahindraRed hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 4 Structured Silver-White Specification Flow Panels Positioned in Open Center Aisle */}
          <div
            key={selectedFullSpec.id}
            style={{ left: `${panelAnchorX}%`, transform: 'translateX(-50%)' }}
            className="hidden md:block absolute top-0 bottom-0 w-[300px] z-30 pointer-events-none"
          >
            {FLOW_PANEL_LAYOUT.map((panel, idx) => (
              <div
                key={`${selectedFullSpec.id}-${panel.key}`}
                style={{
                  top: `${panel.offsetY}%`,
                  transform: 'translateY(-50%)',
                  animation: `fadeInPanel 360ms ease-out ${idx * 65}ms both`,
                  background:
                    'linear-gradient(135deg, rgba(248, 250, 252, 0.96) 0%, rgba(226, 232, 240, 0.95) 100%)',
                }}
                className="pointer-events-auto absolute inset-x-0 rounded-xl border border-white shadow-[0_18px_45px_rgba(0,0,0,0.62)] overflow-hidden text-[#111318]"
              >
                <div className="h-[3px] w-full bg-gradient-to-r from-mahindraRed via-[#ff3352] to-mahindraRed/60" />
                <div className="px-4 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-mahindraRed">
                      {panel.title}
                    </span>
                    <span className="text-[9px] font-mono text-black/45 uppercase">
                      0{idx + 1}
                    </span>
                  </div>

                  {panel.key === 'engine' && (
                    <div className="mt-1 space-y-0.5 text-xs">
                      <div className="font-display font-bold text-sm">
                        {selectedFullSpec.hp} · {selectedFullSpec.engineCapacity}
                      </div>
                      <div className="text-[#363b45]">
                        {selectedFullSpec.cylinders} · Max Torque: {selectedFullSpec.maxTorque} (@{' '}
                        {selectedFullSpec.ratedRpm})
                      </div>
                    </div>
                  )}

                  {panel.key === 'transmission' && (
                    <div className="mt-1 space-y-0.5 text-xs">
                      <div className="font-display font-bold leading-snug">
                        {selectedFullSpec.transmission}
                      </div>
                      <div className="text-[#363b45]">
                        {selectedFullSpec.clutch} · {selectedFullSpec.steering}
                      </div>
                    </div>
                  )}

                  {panel.key === 'hydraulics' && (
                    <div className="mt-1 space-y-0.5 text-xs">
                      <div className="font-display font-bold">
                        Hydraulics: {selectedFullSpec.hydraulics}
                      </div>
                      <div className="text-[#363b45]">
                        PTO: {selectedFullSpec.ptoPower} · {selectedFullSpec.brakes}
                      </div>
                    </div>
                  )}

                  {panel.key === 'fuelFeatures' && (
                    <div className="mt-1 space-y-0.5 text-xs">
                      <div className="font-display font-bold">
                        Fuel Tank: {selectedFullSpec.fuelTank} · {selectedFullSpec.warranty}
                      </div>
                      <div className="text-[#363b45] line-clamp-2">
                        {selectedFullSpec.features[0]}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Compact Mobile Flow Panel */}
          <div className="md:hidden absolute bottom-[5.25rem] inset-x-4 z-30 rounded-2xl bg-[#f7f9fc]/95 border-t-4 border-mahindraRed p-4 shadow-2xl text-[#111318]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-sm font-display font-black uppercase">
                  {selectedFullSpec.name}
                </div>
                <div className="text-[11px] font-mono text-mahindraRed font-semibold">
                  {selectedFullSpec.hp} · {selectedFullSpec.engineCapacity} ·{' '}
                  {selectedFullSpec.maxTorque}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSelectTractor(null)}
                aria-label="Close tractor details"
                className="p-1.5 rounded-full bg-black/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-[11px] text-[#2c303a]">
              <div>
                <strong>Transmission:</strong> {selectedFullSpec.transmission}
              </div>
              <div>
                <strong>Hydraulics:</strong> {selectedFullSpec.hydraulics}
              </div>
              <div>
                <strong>PTO:</strong> {selectedFullSpec.ptoPower}
              </div>
              <div>
                <strong>Fuel Tank:</strong> {selectedFullSpec.fuelTank}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ====================================================================
          SHOWROOM HUD CONTROLS & COPY (Shown Once Showroom Opens at p >= 0.44)
         ==================================================================== */}
      {opShowroom > 0.02 && (
        <>
          <div
            style={{ opacity: opShowroom }}
            className="absolute top-24 right-5 sm:right-10 z-30 flex items-center gap-3"
          >
            <button
              type="button"
              onClick={toggleAmbience}
              aria-label={ambienceOn ? 'Mute showroom ambience' : 'Play showroom ambience'}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/60 hover:bg-mahindraRed/25 border border-white/15 backdrop-blur-md text-[11px] font-mono uppercase tracking-wider text-white/85 hover:text-white transition-colors"
            >
              {ambienceOn ? (
                <Volume2 className="w-3.5 h-3.5 text-mahindraRed" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-metallicSilver" />
              )}
              <span className="hidden sm:inline">{ambienceOn ? 'Ambience On' : 'Ambience Off'}</span>
            </button>
          </div>

          {opExteriorTop > 0.01 && (
            <div
              style={{ opacity: opExteriorTop }}
              className="pointer-events-none absolute top-36 sm:top-40 right-5 sm:right-10 lg:right-14 z-20 max-w-sm text-right"
            >
              <h2 className="font-display font-black uppercase tracking-[-0.02em] text-2xl sm:text-4xl text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
                Built for Every Terrain
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/80 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                Step inside Sri Sankar Motors, Dunguripali — authorized Mahindra Tractors showroom.
              </p>
            </div>
          )}

          {opExteriorBottom > 0.01 && (
            <div
              style={{ opacity: opExteriorBottom }}
              className="pointer-events-none absolute bottom-[5.25rem] sm:bottom-20 left-5 sm:left-10 lg:left-14 z-20 max-w-md"
            >
              <h3 className="font-display font-black uppercase tracking-[-0.02em] text-2xl sm:text-4xl text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
                Engineered for Power
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                Every Mahindra tractor begins with rugged diesel engineering, built to pull deeper
                and outlast every harvest season.
              </p>
            </div>
          )}

          {opInteriorBottom > 0.01 && (
            <div
              style={{ opacity: opInteriorBottom }}
              className="absolute bottom-[5.25rem] sm:bottom-16 left-5 sm:left-10 lg:left-14 z-20 max-w-md rounded-2xl bg-black/55 backdrop-blur-md border border-white/10 p-4 sm:p-5 shadow-2xl"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.26em] text-mahindraRed mb-1">
                Sri Sankar Motors · Dunguripali Showroom
              </div>
              <h3 className="font-display font-black uppercase tracking-[-0.02em] text-xl sm:text-3xl text-white">
                Command Every Field
              </h3>
              <p className="mt-1 text-xs text-white/85 leading-relaxed">
                Six genuine Mahindra tractors displayed simultaneously. Click any tractor on the
                floor to inspect its specifications, or click empty space to reset view.
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2.5">
                <Link
                  to="/tractors"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-mahindraRed hover:bg-red-600 text-white text-[11px] font-semibold uppercase tracking-wider transition-colors shadow-lg"
                >
                  <span>Explore Full Range</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white/5 hover:bg-white/15 border border-white/20 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors"
                >
                  <Scale className="w-3.5 h-3.5 text-mahindraRed" />
                  <span>Compare</span>
                </Link>
              </div>
            </div>
          )}

          {hoveredTractor && (
            <div className="pointer-events-none absolute bottom-[5.25rem] sm:bottom-20 left-1/2 -translate-x-1/2 z-30">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/80 border border-mahindraRed/75 backdrop-blur-xl shadow-2xl">
                <span className="w-2 h-2 rounded-full bg-mahindraRed" />
                <span className="text-xs sm:text-sm font-display font-bold text-white uppercase">
                  {hoveredTractor.name}
                </span>
                <span className="text-[11px] font-mono text-mahindraRed">
                  {hoveredFullSpec?.hp ?? hoveredTractor.hp} · Click to inspect
                </span>
              </div>
            </div>
          )}

          <div
            style={{ opacity: opShowroom * (selectedId ? 0 : 1) }}
            className="hidden sm:flex items-center gap-3 absolute bottom-[5.25rem] sm:bottom-20 right-5 sm:right-10 lg:right-14 z-20 pointer-events-none transition-opacity duration-300"
          >
            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-black/55 border border-white/15 backdrop-blur-md">
              <Award className="w-4 h-4 text-mahindraRed shrink-0" />
              <div>
                <div className="text-sm font-display font-black text-white leading-none">23+</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-white/75 mt-0.5">
                  Years Trust
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-black/55 border border-white/15 backdrop-blur-md">
              <Tractor className="w-4 h-4 text-mahindraRed shrink-0" />
              <div>
                <div className="text-sm font-display font-black text-white leading-none">
                  6 Models
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-white/75 mt-0.5">
                  On Floor Now
                </div>
              </div>
            </div>
          </div>

          <div
            style={{ opacity: opShowroom }}
            className="pointer-events-none absolute bottom-0 inset-x-0 z-20 bg-black/75 border-t border-white/10 backdrop-blur-md px-5 sm:px-10 py-2.5"
          >
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.1em] sm:tracking-[0.22em] text-white/75">
              <span>Mahindra OJA 3140 · JIVO 365 DI · 475 DI SP Plus</span>
              <span className="hidden md:inline text-mahindraRed">
                ◆ SRI SANKAR MOTORS · DUNGURIPALI ◆
              </span>
              <span>575 DI XP Plus · Yuvo Tech+ 575 DI · Arjun Novo 605 DI-i</span>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes fadeInPanel {
          from { opacity: 0; transform: translateY(-42%); }
          to { opacity: 1; transform: translateY(-50%); }
        }
      `}</style>
    </section>
  );
}
