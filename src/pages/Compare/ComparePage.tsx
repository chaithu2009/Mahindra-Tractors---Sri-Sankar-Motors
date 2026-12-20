import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Scale } from 'lucide-react';
import { TRACTOR_MODELS } from '../../data/tractors';
import { soundEngine } from '../../utils/soundDesign';

export function ComparePage() {
  const [searchParams] = useSearchParams();
  const initialA = searchParams.get('a') || 'yuvo-tech-plus-575';
  const initialB = searchParams.get('b') || '575-di-xp-plus';
  const initialC = searchParams.get('c') || 'arjun-novo-605-di-i';

  const [selectedIds, setSelectedIds] = useState<[string, string, string]>([
    initialA,
    initialB,
    initialC,
  ]);
  const [drivetrainMode, setDrivetrainMode] = useState<'2WD' | '4WD'>('4WD');

  const models = selectedIds.map(
    (id) => TRACTOR_MODELS.find((m) => m.id === id) || TRACTOR_MODELS[0]
  );

  const handleChange = (slotIdx: number, newId: string) => {
    soundEngine.playMechanicalClick();
    setSelectedIds((prev) => {
      const next: [string, string, string] = [...prev] as [string, string, string];
      next[slotIdx] = newId;
      return next;
    });
  };

  const rows = [
    { label: 'Series Family', getter: (m: (typeof models)[number]) => m.series },
    { label: 'Horsepower', getter: (m: (typeof models)[number]) => m.hp },
    { label: 'Engine Capacity', getter: (m: (typeof models)[number]) => m.engineCapacity },
    { label: 'Cylinders', getter: (m: (typeof models)[number]) => m.cylinders },
    { label: 'Max Torque', getter: (m: (typeof models)[number]) => m.maxTorque },
    { label: 'Rated RPM', getter: (m: (typeof models)[number]) => m.ratedRpm },
    { label: 'PTO Output', getter: (m: (typeof models)[number]) => m.ptoPower },
    { label: 'Transmission', getter: (m: (typeof models)[number]) => m.transmission },
    { label: 'Clutch', getter: (m: (typeof models)[number]) => m.clutch },
    { label: 'Drive Type', getter: (m: (typeof models)[number]) => m.driveType },
    { label: 'Hydraulic Lift Capacity', getter: (m: (typeof models)[number]) => m.hydraulics },
    { label: 'Tyre Configuration', getter: (m: (typeof models)[number]) => m.tyreConfiguration },
    { label: 'Steering', getter: (m: (typeof models)[number]) => m.steering },
    { label: 'Brakes', getter: (m: (typeof models)[number]) => m.brakes },
    { label: 'Fuel Tank', getter: (m: (typeof models)[number]) => m.fuelTank },
    { label: 'Warranty', getter: (m: (typeof models)[number]) => m.warranty },
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
            <Scale className="w-4 h-4" />
            <span>Side-by-Side Specification Matrix</span>
          </div>
          <h1 className="font-display font-black uppercase tracking-[-0.02em] text-4xl sm:text-6xl text-white">
            COMPARE <span className="text-mahindraRed">MAHINDRA TRACTORS</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-metallicSilver max-w-2xl">
            Select up to three Mahindra models to compare verified horsepower, torque, gearbox,
            lifting capacity, and drive configuration.
          </p>
        </div>

        {/* Model Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {models.map((m, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-5 border border-white/10">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-mahindraRed mb-2">
                Tractor Slot {idx + 1}
              </label>
              <select
                value={m.id}
                onChange={(e) => handleChange(idx, e.target.value)}
                className="w-full rounded-lg bg-obsidian border border-white/15 focus:border-mahindraRed px-3.5 py-2.5 text-sm text-white mb-4"
              >
                {TRACTOR_MODELS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name} ({opt.hp})
                  </option>
                ))}
              </select>

              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-obsidian mb-4 border border-white/10">
                <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display font-extrabold text-2xl text-white">{m.hp}</div>
                  <div className="text-xs font-mono text-mahindraRed">{m.maxTorque}</div>
                </div>
                <Link
                  to={`/tractors/${m.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md mahindra-btn-outline text-xs font-medium text-white"
                >
                  <span>Full Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 text-mahindraRed" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="glass-panel rounded-2xl border border-white/10 overflow-x-auto mb-14">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-white/15 bg-charcoal">
                <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-metallicSilver w-52">
                  Specification
                </th>
                {models.map((m, idx) => (
                  <th key={idx} className="py-4 px-5 font-display font-extrabold text-lg text-white">
                    {m.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
              {rows.map((row) => (
                <tr key={row.label} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-xs uppercase text-metallicSilver">
                    {row.label}
                  </td>
                  {models.map((m, idx) => (
                    <td key={idx} className="py-3.5 px-5 text-white font-medium">
                      {row.getter(m)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Photorealistic 2WD vs 4WD Architecture Comparison */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.24em] text-mahindraRed">
              Drivetrain Architecture Comparison
            </div>
            <h2 className="font-display font-black uppercase text-3xl sm:text-4xl text-white">
              2WD VS 4WD <span className="text-mahindraRed">TRACTION</span>
            </h2>
            <p className="text-xs sm:text-sm text-metallicSilver leading-relaxed">
              Compare 2WD utility balance against sealed 4WD front-axle traction for wet paddy
              puddling and heavy draft implements.
            </p>

            <div className="inline-flex rounded-lg bg-obsidian p-1 border border-white/12">
              {(['2WD', '4WD'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    soundEngine.playMechanicalClick();
                    setDrivetrainMode(mode);
                  }}
                  className={`px-5 py-2 rounded-md text-xs font-semibold transition-colors ${
                    drivetrainMode === mode
                      ? 'bg-mahindraRed text-white'
                      : 'text-metallicSilver hover:text-white'
                  }`}
                >
                  {mode} Configuration
                </button>
              ))}
            </div>

            <div className="space-y-2 text-xs text-white/90 pt-1">
              {(drivetrainMode === '4WD'
                ? [
                    'Active front + rear planetary axles reduce mud slip in flooded fields',
                    'Ideal for Yuvo Tech+ 575 4WD, OJA 3140, JIVO 365 & Arjun Novo 4WD',
                  ]
                : [
                    'Nimble turning radius and lower road rolling resistance for haulage',
                    'Proven across Mahindra 265, 275, 475, 575 XP Plus & SP Plus',
                  ]
              ).map((pt) => (
                <div key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-mahindraRed shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-[16/10] bg-obsidian">
              <img
                src={
                  drivetrainMode === '4WD'
                    ? '/images/details/detail-front-4wd-axle.jpg'
                    : '/images/hero-575-di.jpg'
                }
                alt={drivetrainMode === '4WD' ? 'Mahindra 4WD Front Axle' : 'Mahindra 2WD 575 DI'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                <span className="text-white">
                  {drivetrainMode === '4WD' ? 'Sealed 4WD Front + Rear Axles' : '2WD Rear-Axle Drive'}
                </span>
                <span className="text-mahindraRed">{drivetrainMode}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
