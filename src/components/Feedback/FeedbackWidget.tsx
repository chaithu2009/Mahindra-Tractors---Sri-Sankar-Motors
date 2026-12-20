import { useState } from 'react';
import { CheckCircle2, MessageSquareHeart, Star } from 'lucide-react';
import { soundEngine } from '../../utils/soundDesign';

export function FeedbackWidget() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    soundEngine.playMechanicalClick();
    setSubmitted(true);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 text-center max-w-3xl mx-auto">
      <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.26em] text-mahindraRed uppercase mb-2">
        <MessageSquareHeart className="w-4 h-4" />
        <span>Visitor Feedback</span>
      </div>
      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
        How Was Your Showroom Experience?
      </h3>
      <p className="mt-2 text-xs sm:text-sm text-metallicSilver">
        Rate the Sri Sankar Motors digital showroom preview or share feedback for our team.
      </p>

      {submitted ? (
        <div className="mt-5 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-emerald-500/10 border border-emerald-400/35 text-left">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <div className="text-sm font-semibold text-white">
              Thank You for Your Feedback! ({rating}/5)
            </div>
            <div className="text-xs text-metallicSilver">
              Recorded locally for this browsing session.
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= (hoverRating || rating);
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => {
                    soundEngine.playMechanicalClick();
                    setRating(star);
                  }}
                  aria-label={`Rate ${star} out of 5`}
                  className="p-1.5 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-7 h-7 transition-colors ${
                      active ? 'fill-mahindraRed text-mahindraRed' : 'text-white/25'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share suggestions or model inquiries (optional)..."
              className="flex-1 rounded-lg bg-obsidian border border-white/15 focus:border-mahindraRed focus:outline-none px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-metallicSilver/45"
            />
            <button
              type="submit"
              disabled={rating === 0}
              className="px-5 py-2.5 rounded-lg mahindra-btn-outline disabled:opacity-40 text-white text-xs font-semibold uppercase tracking-wider shrink-0"
            >
              Save Rating
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
