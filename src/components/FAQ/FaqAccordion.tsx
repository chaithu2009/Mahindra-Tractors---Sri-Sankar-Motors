import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/mediaAndBlogs';
import { soundEngine } from '../../utils/soundDesign';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
        <HelpCircle className="w-4 h-4" />
        <span>Frequently Asked Questions</span>
      </div>

      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="glass-panel rounded-2xl border border-white/12 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playMechanicalClick();
                setOpenId(isOpen ? null : item.id);
              }}
              aria-expanded={isOpen}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/5 transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-mahindraRed block">
                  {item.category}
                </span>
                <span className="text-sm sm:text-base font-semibold text-white">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-metallicSilver shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-mahindraRed' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-metallicSilver leading-relaxed border-t border-white/10">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
