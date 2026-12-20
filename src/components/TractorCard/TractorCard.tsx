import { Link } from 'react-router-dom';
import { ArrowRight, Check, Columns, Gauge, Layers, Wrench } from 'lucide-react';
import type { TractorModel } from '../../data/tractors';
import { soundEngine } from '../../utils/soundDesign';

interface TractorCardProps {
  model: TractorModel;
  isCompared?: boolean;
  onToggleCompare?: (id: string) => void;
}

export function TractorCard({ model, isCompared = false, onToggleCompare }: TractorCardProps) {
  return (
    <article className="group glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-mahindraRed/65 transition-all flex flex-col justify-between shadow-xl">
      <div>
        <div className="relative aspect-[16/10] bg-obsidian overflow-hidden">
          <img
            src={model.image}
            alt={model.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/95 via-transparent to-black/25" />

          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-black/75 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white">
              {model.family}
            </span>
            <span className="px-2.5 py-1 rounded bg-mahindraRed text-[10px] font-mono uppercase tracking-wider text-white">
              {model.driveAvailability}
            </span>
          </div>

          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
            <div>
              <div className="font-display font-black text-2xl text-white leading-none">{model.hp}</div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-metallicSilver">
                {model.cylinders}
              </div>
            </div>
            {onToggleCompare && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playMechanicalClick();
                  onToggleCompare(model.id);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] font-medium border transition-colors ${
                  isCompared
                    ? 'bg-mahindraRed border-mahindraRed text-white'
                    : 'bg-black/75 border-white/20 text-metallicSilver hover:text-white'
                }`}
              >
                {isCompared ? <Check className="w-3.5 h-3.5" /> : <Columns className="w-3.5 h-3.5" />}
                <span>{isCompared ? 'Selected' : 'Compare'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="p-5">
          <div className="text-[10px] font-mono uppercase tracking-widest text-mahindraRed">
            {model.series}
          </div>
          <h3 className="mt-1 font-display font-extrabold text-xl sm:text-2xl tracking-tight text-white">
            {model.name}
          </h3>
          <p className="mt-2 text-xs text-metallicSilver leading-relaxed line-clamp-2">
            {model.tagline}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-obsidian border border-white/8 p-2.5">
              <div className="flex items-center gap-1 text-[10px] font-mono uppercase text-metallicSilver">
                <Gauge className="w-3 h-3 text-mahindraRed" />
                <span>Torque</span>
              </div>
              <div className="mt-0.5 font-semibold text-white">{model.maxTorque}</div>
            </div>
            <div className="rounded-lg bg-obsidian border border-white/8 p-2.5">
              <div className="flex items-center gap-1 text-[10px] font-mono uppercase text-metallicSilver">
                <Wrench className="w-3 h-3 text-mahindraRed" />
                <span>Lift</span>
              </div>
              <div className="mt-0.5 font-semibold text-white">{model.liftCapacityKg} kg</div>
            </div>
            <div className="col-span-2 rounded-lg bg-obsidian border border-white/8 p-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-metallicSilver shrink-0">
                <Layers className="w-3 h-3 text-mahindraRed" />
                <span>PTO</span>
              </div>
              <div className="font-medium text-white text-right truncate">{model.ptoPower}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 flex items-center gap-2.5">
        <Link
          to={`/tractors/${model.id}`}
          onClick={() => soundEngine.playMechanicalClick()}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-md mahindra-btn-outline text-white text-xs font-medium tracking-wide"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 text-mahindraRed" />
        </Link>
        <Link
          to={`/contact?model=${encodeURIComponent(model.name)}#enquiry`}
          onClick={() => soundEngine.playMechanicalClick()}
          className="py-2.5 px-4 rounded-md bg-mahindraRed hover:bg-red-600 text-white text-xs font-semibold tracking-wide transition-colors"
        >
          Enquire
        </Link>
      </div>
    </article>
  );
}
