import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Wrench } from 'lucide-react';
import {
  IMPLEMENT_CATEGORIES,
  IMPLEMENTS_CATALOG,
  type ImplementCategory,
} from '../../data/implements';
import { BUSINESS_INFO } from '../../data/business';
import { soundEngine } from '../../utils/soundDesign';

export function ImplementsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ImplementCategory | 'ALL'>('ALL');

  const items = useMemo(() => {
    if (selectedCategory === 'ALL') return IMPLEMENTS_CATALOG;
    return IMPLEMENTS_CATALOG.filter((i) => i.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[#050506] text-white pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
              <Wrench className="w-4 h-4" />
              <span>Matched Agricultural Equipment</span>
            </div>
            <h1 className="font-display font-black uppercase tracking-[-0.02em] text-4xl sm:text-6xl text-white">
              MAHINDRA <span className="text-mahindraRed">IMPLEMENTS</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-metallicSilver max-w-2xl leading-relaxed">
              Genuine rotavators, cultivators, MB ploughs, seed drills, disc harrows, and
              harvesting equipment engineered to pair seamlessly with Mahindra tractor hydraulics
              and PTO output.
            </p>
          </div>
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/12 shadow-2xl">
            <img
              src={BUSINESS_INFO.showroomImages.exteriorImplements}
              alt="Mahindra Agricultural Implements Displayed Outside Sri Sankar Motors Showroom"
              className="w-full h-56 sm:h-64 object-cover"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => {
              soundEngine.playMechanicalClick();
              setSelectedCategory('ALL');
            }}
            className={`px-4 py-2 rounded-md text-xs font-semibold border transition-all ${
              selectedCategory === 'ALL'
                ? 'bg-mahindraRed border-mahindraRed text-white'
                : 'bg-charcoal border-white/12 text-metallicSilver hover:text-white'
            }`}
          >
            All Implements ({IMPLEMENTS_CATALOG.length})
          </button>
          {IMPLEMENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                soundEngine.playMechanicalClick();
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 rounded-md text-xs font-semibold border transition-all ${
                selectedCategory === cat
                  ? 'bg-mahindraRed border-mahindraRed text-white'
                  : 'bg-charcoal border-white/12 text-metallicSilver hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((imp) => (
            <article
              key={imp.id}
              className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-mahindraRed/65 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-obsidian overflow-hidden">
                  <img
                    src={imp.image}
                    alt={imp.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/80 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-mahindraRed">
                    {imp.category}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="font-display font-extrabold text-2xl text-white">{imp.name}</h2>
                  <div className="mt-1 text-xs font-mono text-metallicSilver">
                    Compatible: <span className="text-white">{imp.compatibleHp}</span> · Width:{' '}
                    <span className="text-white">{imp.workingWidth}</span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-metallicSilver leading-relaxed">
                    {imp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {imp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-white/90">
                        <CheckCircle2 className="w-3.5 h-3.5 text-mahindraRed shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  to={`/contact?model=${encodeURIComponent(`${imp.name} [${imp.category}]`)}&type=Agricultural%20Implements#enquiry`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md mahindra-btn-outline text-white text-xs font-semibold uppercase tracking-wider"
                >
                  <span>Enquire for Implement</span>
                  <ArrowRight className="w-4 h-4 text-mahindraRed" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
