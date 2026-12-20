import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Cog, Cpu, ShieldCheck, Wrench } from 'lucide-react';
import { MahindraEngineeringScroll } from '../../components/Engineering/MahindraEngineeringScroll';
import { soundEngine } from '../../utils/soundDesign';

export function InnovationPage() {
  const [driveMode, setDriveMode] = useState<'2WD' | '4WD'>('4WD');

  return (
    <div className="min-h-screen bg-[#050506] text-white pt-[72px]">
      {/* Page Hero */}
      <section className="relative py-20 lg:py-24 overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="absolute inset-0 mahindra-horizon-glow pointer-events-none" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-mono uppercase tracking-[0.28em] text-mahindraRed">
              Mahindra Engineering &amp; Innovation
            </div>
            <h1 className="font-display font-black uppercase tracking-[-0.02em] leading-[0.94] text-4xl sm:text-6xl">
              <span className="block text-white">PRECISION BUILT</span>
              <span className="block text-mahindraRed">FOR EVERY TERRAIN</span>
            </h1>
            <div className="w-14 h-[2px] bg-mahindraRed rounded-full" />
            <p className="text-sm sm:text-base text-metallicSilver leading-relaxed max-w-xl">
              Explore Mahindra’s Extra Long Stroke (ELS) and M-Zip engines, 12F+3R &amp; 15F+3R
              transmissions, sealed 4WD front axles, and high-precision ADDC/EDDC hydraulics.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/tractors"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md mahindra-btn-outline text-xs sm:text-sm font-medium text-white"
              >
                <span>Explore Tractor Range</span>
                <ArrowRight className="w-4 h-4 text-mahindraRed" />
              </Link>
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/15 hover:border-white/40 text-xs sm:text-sm font-medium text-white/90"
              >
                <span>Compare Models</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/12 shadow-2xl">
              <img
                src="/images/details/detail-engine-bonnet.jpg"
                alt="Mahindra Engine & Sculpted Bonnet Architecture"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Mechanical Inspection */}
      <MahindraEngineeringScroll />

      {/* Interactive 2WD vs 4WD Engineering Comparison */}
      <section className="py-20 lg:py-28 bg-[#050506] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
                Traction Architecture
              </div>
              <h2 className="font-display font-black uppercase text-3xl sm:text-5xl text-white">
                2WD VS 4WD <span className="text-mahindraRed">DRIVETRAIN</span>
              </h2>
            </div>

            <div className="inline-flex rounded-lg bg-charcoal border border-white/12 p-1">
              {(['2WD', '4WD'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    soundEngine.playMechanicalClick();
                    setDriveMode(mode);
                  }}
                  className={`px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                    driveMode === mode
                      ? 'bg-mahindraRed text-white'
                      : 'text-metallicSilver hover:text-white'
                  }`}
                >
                  {mode} Architecture
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden border border-white/12 bg-charcoal aspect-[16/10]">
                <img
                  src={
                    driveMode === '4WD'
                      ? '/images/hero-yuvo-tech-575.jpg'
                      : '/images/hero-575-di.jpg'
                  }
                  alt={driveMode === '4WD' ? 'Mahindra Yuvo Tech+ 575 DI 4WD' : 'Mahindra 575 DI 2WD'}
                  className="w-full h-full object-cover object-[68%_52%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono">
                  <span className="text-white">
                    {driveMode === '4WD'
                      ? 'ACTIVE FRONT + REAR PLANETARY AXLES'
                      : 'REAR-WHEEL DRIVE · HIGH HAULAGE EFFICIENCY'}
                  </span>
                  <span className="text-mahindraRed">{driveMode}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="text-xs font-mono uppercase tracking-[0.22em] text-mahindraRed">
                {driveMode === '4WD' ? 'All-Wheel Agricultural Grip' : 'Agile Utility & Haulage'}
              </div>
              <h3 className="font-display font-extrabold text-3xl text-white">
                {driveMode === '4WD'
                  ? 'Mahindra Sealed 4WD System'
                  : 'Mahindra 2WD Utility Architecture'}
              </h3>
              <p className="text-sm text-metallicSilver leading-relaxed">
                {driveMode === '4WD'
                  ? 'Transfers engine torque to both heavy-lugged front and rear tyres, minimizing wheel slip in wet paddy puddling, steep bunds, and heavy loader operations.'
                  : 'Delivers crisp turning radius, low tyre maintenance cost, and high diesel mileage for dryland tillage, seed drilling, and rural trolley haulage.'}
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-white/90">
                {(driveMode === '4WD'
                  ? [
                      'Sealed front axle prevents mud & water ingress during deep puddling',
                      'Reduced wheel slip lowers diesel wasted per acre in soft clay',
                      'Available across OJA, JIVO, Yuvo Tech+, and Arjun Novo series',
                    ]
                  : [
                      'Tight turning radius ideal for headlands and rural road haulage',
                      'Lower rolling resistance on dry soil and road transport',
                      'Proven across Yuvraj, XP Plus, SP Plus, and Arjun 555 series',
                    ]
                ).map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-mahindraRed shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/tractors`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md mahindra-btn-outline text-xs font-semibold uppercase tracking-wider text-white"
              >
                <span>Browse {driveMode} Models</span>
                <ArrowRight className="w-4 h-4 text-mahindraRed" />
              </Link>
            </div>
          </div>

          {/* Four Engineering Pillars */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Cpu,
                title: 'ELS & M-Zip Engines',
                desc: 'High backup torque with cleaner combustion and low vibration.',
              },
              {
                icon: Cog,
                title: 'Multi-Speed Gearboxes',
                desc: '8F+2R, 12F+3R side-shift, 12F+12R shuttle & 15F+3R synchromesh.',
              },
              {
                icon: Wrench,
                title: 'ADDC / EDDC Hydraulics',
                desc: 'Automatic draft & depth sensing up to 2,200 kg lifting capacity.',
              },
              {
                icon: ShieldCheck,
                title: 'Oil-Immersed Brakes',
                desc: 'Multi-disc OIB stopping reliability across rural roads and slopes.',
              },
            ].map((card) => (
              <div key={card.title} className="glass-panel rounded-2xl p-5 border border-white/10">
                <card.icon className="w-5 h-5 text-mahindraRed mb-3" />
                <div className="font-display font-bold text-lg text-white">{card.title}</div>
                <p className="mt-1.5 text-xs text-metallicSilver leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
