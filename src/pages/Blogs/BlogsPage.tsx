import { useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../../data/mediaAndBlogs';
import { FaqAccordion } from '../../components/FAQ/FaqAccordion';

export function BlogsPage() {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  return (
    <div className="min-h-screen bg-[#050506] text-white pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 space-y-16">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
            <BookOpen className="w-4 h-4" />
            <span>Knowledge Center</span>
          </div>
          <h1 className="font-display font-black uppercase tracking-[-0.02em] text-4xl sm:text-6xl text-white">
            AGRICULTURAL <span className="text-mahindraRed">BLOGS &amp; GUIDES</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-metallicSilver max-w-2xl">
            Practical guides on tractor selection, 2WD vs 4WD paddy performance, maintenance
            checklists, and matching implements.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-mahindraRed/65 transition-all flex flex-col justify-between"
              >
                <div>
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] font-mono text-mahindraRed uppercase">
                      <span>{article.category}</span>
                      <span className="text-metallicSilver">{article.readTime}</span>
                    </div>
                    <h2 className="mt-2 font-display font-extrabold text-2xl text-white">
                      {article.title}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-metallicSilver leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="px-5 py-2.5 rounded-md mahindra-btn-outline text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    Read Full Guide
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div id="faq">
          <FaqAccordion />
        </div>
      </div>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full bg-charcoal border border-white/20 rounded-2xl overflow-hidden shadow-2xl max-h-[88vh] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="text-xs font-mono uppercase text-mahindraRed">
                {activeArticle.category} · {activeArticle.readTime}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-mahindraRed text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {activeArticle.title}
              </h2>
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-52 object-cover rounded-xl"
              />
              {activeArticle.content.map((para, idx) => (
                <p key={idx} className="text-sm text-metallicSilver leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
