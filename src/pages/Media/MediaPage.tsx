import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Film, Play, X } from 'lucide-react';
import { MEDIA_ITEMS, type MediaItem } from '../../data/mediaAndBlogs';
import { soundEngine } from '../../utils/soundDesign';

export function MediaPage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | MediaItem['category']>('ALL');
  const [activeVideo, setActiveVideo] = useState<MediaItem | null>(null);

  const categories: Array<'ALL' | MediaItem['category']> = [
    'ALL',
    'Tractor Demonstration',
    'Product Introduction',
    'Agricultural Application',
    'Farming Story',
  ];

  const items =
    selectedCategory === 'ALL'
      ? MEDIA_ITEMS
      : MEDIA_ITEMS.filter((item) => item.category === selectedCategory);

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const offset = dir === 'left' ? -380 : 380;
    carouselRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
              <Film className="w-4 h-4" />
              <span>Demonstrations &amp; Farming Stories</span>
            </div>
            <h1 className="font-display font-black uppercase tracking-[-0.02em] text-4xl sm:text-6xl text-white">
              VIDEOS &amp; <span className="text-mahindraRed">MEDIA</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-metallicSilver max-w-2xl">
              Explore Mahindra tractor demonstrations, 4WD paddy puddling showcases, and implement
              matchups curated for Odisha agriculture.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              aria-label="Scroll media left"
              className="w-10 h-10 rounded-full bg-charcoal border border-white/15 hover:border-mahindraRed flex items-center justify-center text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              aria-label="Scroll media right"
              className="w-10 h-10 rounded-full bg-charcoal border border-white/15 hover:border-mahindraRed flex items-center justify-center text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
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
              {cat === 'ALL' ? 'All Media' : cat}
            </button>
          ))}
        </div>

        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="w-[310px] sm:w-[370px] shrink-0 snap-start glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-mahindraRed/65 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-obsidian overflow-hidden group">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playMechanicalClick();
                        setActiveVideo(item);
                      }}
                      aria-label={`Play ${item.title}`}
                      className="w-14 h-14 rounded-full bg-mahindraRed hover:bg-red-600 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
                    >
                      <Play className="w-6 h-6 ml-0.5" />
                    </button>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                    {item.duration}
                  </span>
                </div>

                <div className="p-5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-mahindraRed">
                    {item.category}
                  </div>
                  <h2 className="mt-1 font-display font-extrabold text-xl text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs text-metallicSilver leading-relaxed">{item.summary}</p>
                </div>
              </div>

              <div className="px-5 pb-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  className="px-4 py-2 rounded-md mahindra-btn-outline text-xs font-semibold text-white"
                >
                  Watch Preview
                </button>
                <a
                  href={item.youtubeWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-metallicSilver hover:text-white"
                >
                  <span>Official Channel</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-charcoal border border-white/20 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <div className="text-[10px] font-mono uppercase text-mahindraRed">
                  {activeVideo.category}
                </div>
                <div className="text-sm font-semibold text-white">{activeVideo.title}</div>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-mahindraRed text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                title={activeVideo.title}
                src={activeVideo.youtubeEmbedUrl}
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
            <div className="px-5 py-4 text-xs text-metallicSilver flex flex-wrap items-center justify-between gap-2">
              <span>{activeVideo.summary}</span>
              <a
                href={activeVideo.youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-mahindraRed font-semibold"
              >
                <span>Open Mahindra Tractors Official YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
