import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Cog, Cpu, Gauge, Scale, ShieldCheck, Wrench } from 'lucide-react';
import { TRACTOR_MODELS } from '../../data/tractors';
import { TractorCard } from '../../components/TractorCard/TractorCard';

export function TractorDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const model = TRACTOR_MODELS.find((m) => m.id === id) || TRACTOR_MODELS[0];
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const similarTractors = TRACTOR_MODELS.filter(
    (m) => m.id !== model.id && (m.family === model.family || Math.abs(m.hpNumber - model.hpNumber) <= 8)
  ).slice(0, 3);

  const specs = [
    { label: 'Engine Power', value: model.hp },
    { label: 'Displacement', value: model.engineCapacity },
    { label: 'Cylinders', value: model.cylinders },
    { label: 'Maximum Torque', value: model.maxTorque },
    { label: 'Rated RPM', value: model.ratedRpm },
    { label: 'PTO Power', value: model.ptoPower },
    { label: 'Transmission', value: model.transmission },
    { label: 'Clutch', value: model.clutch },
    { label: 'Drive Type', value: model.driveType },
    { label: 'Hydraulic Lift Capacity', value: model.hydraulics },
    { label: 'Tyre Configuration', value: model.tyreConfiguration },
    { label: 'Steering', value: model.steering },
    { label: 'Brakes', value: model.brakes },
    { label: 'Fuel Tank Capacity', value: model.fuelTank },
    { label: 'Warranty', value: model.warranty },
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <Link
          to="/tractors"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-metallicSilver hover:text-white mb-6"
        >
          <ArrowLeft className="w-4 h-4 text-mahindraRed" />
          <span>Back to Tractor Catalogue</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="glass-panel rounded-2xl overflow-hidden border border-white/12 aspect-[16/10] bg-obsidian">
              <img
                src={model.galleryImages[activeImageIdx] || model.image}
                alt={model.name}
                className="w-full h-full object-cover"
              />
            </div>

            {model.galleryImages.length > 1 && (
              <div className="flex flex-wrap gap-3">
                {model.galleryImages.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-28 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImageIdx === idx
                        ? 'border-mahindraRed scale-105'
                        : 'border-white/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${model.name} angle ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 border border-white/12">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded bg-mahindraRed text-[10px] font-mono uppercase tracking-wider text-white">
                {model.family}
              </span>
              <span className="px-2.5 py-1 rounded bg-obsidian border border-white/15 text-[10px] font-mono uppercase tracking-wider text-metallicSilver">
                {model.driveAvailability}
              </span>
            </div>

            <h1 className="font-display font-black uppercase tracking-tight text-3xl sm:text-4xl text-white">
              {model.name}
            </h1>
            <p className="mt-2 text-sm text-metallicSilver leading-relaxed">{model.overview}</p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-obsidian border border-white/10 p-3.5">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-metallicSilver">
                  <Gauge className="w-3.5 h-3.5 text-mahindraRed" />
                  <span>Horsepower</span>
                </div>
                <div className="mt-1 font-display font-extrabold text-2xl text-white">{model.hp}</div>
              </div>
              <div className="rounded-xl bg-obsidian border border-white/10 p-3.5">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-metallicSilver">
                  <Cpu className="w-3.5 h-3.5 text-mahindraRed" />
                  <span>Peak Torque</span>
                </div>
                <div className="mt-1 font-display font-extrabold text-2xl text-mahindraRed">{model.maxTorque}</div>
              </div>
              <div className="rounded-xl bg-obsidian border border-white/10 p-3.5">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-metallicSilver">
                  <Wrench className="w-3.5 h-3.5 text-mahindraRed" />
                  <span>Lift Capacity</span>
                </div>
                <div className="mt-1 font-display font-extrabold text-xl text-white">
                  {model.liftCapacityKg} kg
                </div>
              </div>
              <div className="rounded-xl bg-obsidian border border-white/10 p-3.5">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-metallicSilver">
                  <Cog className="w-3.5 h-3.5 text-mahindraRed" />
                  <span>PTO Output</span>
                </div>
                <div className="mt-1 font-display font-extrabold text-xl text-white">{model.ptoPower}</div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to={`/prices?model=${encodeURIComponent(model.name)}`}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-md mahindra-btn-outline text-white text-xs font-semibold uppercase tracking-wider"
              >
                <span>Request Quotation</span>
                <ArrowRight className="w-4 h-4 text-mahindraRed" />
              </Link>
              <Link
                to={`/compare?a=${model.id}`}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-md border border-white/15 hover:border-white/40 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Scale className="w-4 h-4 text-mahindraRed" />
                <span>Compare</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10">
            <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-white mb-6">
              Verified Technical Specifications
            </h2>
            <div className="divide-y divide-white/10">
              {specs.map((row) => (
                <div
                  key={row.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                >
                  <span className="text-xs font-mono uppercase tracking-wider text-metallicSilver">
                    {row.label}
                  </span>
                  <span className="font-medium text-white sm:text-right">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-mahindraRed mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>Key Technical Features</span>
              </div>
              <ul className="space-y-3">
                {model.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-mahindraRed shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10">
              <div className="text-xs font-mono uppercase tracking-widest text-mahindraRed mb-3">
                Recommended Applications
              </div>
              <div className="flex flex-wrap gap-2">
                {model.applications.map((app) => (
                  <span
                    key={app}
                    className="px-3.5 py-2 rounded-lg bg-obsidian border border-white/12 text-xs font-medium text-white"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {similarTractors.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display font-black uppercase text-3xl sm:text-4xl text-white mb-8">
              Similar <span className="text-mahindraRed">Mahindra Tractors</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarTractors.map((sim) => (
                <TractorCard key={sim.id} model={sim} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
