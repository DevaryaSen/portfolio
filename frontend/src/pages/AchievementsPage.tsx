import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, Trophy, X } from 'lucide-react';
import type { AchievementOut } from '../api/types';
import { usePortfolio } from '../context/PortfolioContext';
import { useTheme } from '../context/ThemeContext';
import { formatFullDate, formatYear } from '../utils/dates';
import { BackToDeskButton } from '../components/ui/BackToDeskButton';
import {
  EditorialEmptyState,
  EditorialErrorState,
  EditorialSkeleton,
} from '../components/ui/ApiStateViews';

export function AchievementsPage() {
  const { achievements } = usePortfolio();
  const { isNight } = useTheme();
  const [selected, setSelected] = useState<AchievementOut | null>(null);

  return (
    <div
      className="min-h-screen theme-transition relative overflow-x-hidden"
      style={{
        backgroundColor: 'var(--wall-mid)',
        color: 'var(--ink-primary)',
      }}
    >
      <BackToDeskButton />

      {/* Warm Gallery Overhead Spotlight Glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-14 h-[420px] z-0 theme-transition"
        aria-hidden="true"
        style={{
          background: isNight
            ? 'radial-gradient(ellipse at 50% 0%, rgba(253, 224, 71, 0.14) 0%, transparent 65%)'
            : 'radial-gradient(ellipse at 50% 0%, rgba(255, 248, 220, 0.55) 0%, transparent 65%)',
        }}
      />

      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10"
      >
        {/* Header */}
        <header className="text-center max-w-2xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-[0.22em] border mb-4"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-gold)',
            }}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>The Right Wall Gallery</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-[-0.02em] m-0 mb-3">
            Achievements & Milestones
          </h1>
          <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            A framed wall of awards, honors, and moments worth keeping on display. Click any plaque
            to inspect it up close.
          </p>
        </header>

        {/* Gallery Grid */}
        {achievements.loading && !achievements.hasLoaded ? (
          <EditorialSkeleton rows={4} />
        ) : achievements.error ? (
          <EditorialErrorState message={achievements.error} onRetry={achievements.retry} />
        ) : achievements.data.length === 0 ? (
          <EditorialEmptyState
            title="The gallery wall is ready"
            message="Achievements added through the backend API (/achievements) with is_visible enabled will hang here as illuminated plaques—and the top entries will preview directly on the study room wall."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {achievements.data.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.06, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group text-left p-[7px] rounded-[4px] border-2 cursor-pointer transition-shadow focus-visible:outline-none"
                style={{
                  background: isNight
                    ? 'linear-gradient(135deg, #4B3A2A, #2A2017)'
                    : 'linear-gradient(135deg, #87603B, #543922)',
                  borderColor: '#1E150E',
                  boxShadow: isNight
                    ? '0 14px 32px rgba(0,0,0,0.55)'
                    : '0 12px 26px rgba(42, 26, 12, 0.28)',
                }}
              >
                <div
                  className="h-full min-h-[220px] p-6 flex flex-col justify-between gap-5 theme-transition"
                  style={{
                    backgroundColor: isNight ? '#E6DAC4' : '#FCF7EC',
                    color: '#221A12',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <Award className="w-6 h-6 text-[#A67428] shrink-0" strokeWidth={1.7} />
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#EAE0CC] text-[#5B4B38] border border-[#C7B89E]">
                      {formatYear(item.achieved_on)}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-serif text-[21px] font-medium leading-snug m-0 mb-2">
                      {item.title}
                    </h2>
                    <p className="text-[13px] leading-relaxed text-[#58493A] m-0 line-clamp-3">
                      {item.details}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#D8CCB5]">
                    <span className="font-mono text-[10.5px] text-[#7A6854]">
                      {formatFullDate(item.achieved_on)}
                    </span>
                    <span
                      className="w-4 h-4 rounded-full bg-[#9E3C2D] border border-[#5E2016] shadow-inner group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </motion.main>

      {/* Plaque Detail Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg p-2 rounded-[6px] border-2 shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #916840, #543820)',
                borderColor: '#1E150E',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#FCF7EC] text-[#221A12] p-7 sm:p-9 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F6526]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatFullDate(selected.achieved_on)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="p-1.5 rounded-full hover:bg-black/10 border-0 bg-transparent text-[#221A12] cursor-pointer"
                    aria-label="Close achievement detail"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h2 className="font-serif text-3xl font-normal m-0 leading-tight">
                  {selected.title}
                </h2>
                <p className="text-[15px] leading-[1.8] whitespace-pre-line text-[#4E4032] m-0">
                  {selected.details}
                </p>

                <div className="flex items-center justify-end pt-3 border-t border-[#D9CCB3]">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#7A6751]">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#9E3C2D] border border-[#5B1F16]" />
                    Verified Archive Entry
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
