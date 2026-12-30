import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, Trophy } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useTheme } from '../../context/ThemeContext';
import { formatYear } from '../../utils/dates';

interface AchievementWallProps {
  onClick: () => void;
  className?: string;
}

export function AchievementWall({ onClick, className }: AchievementWallProps) {
  const { achievements } = usePortfolio();
  const { isNight } = useTheme();
  const [hovered, setHovered] = useState(false);

  const featured = achievements.data.slice(0, 4);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`interactive-prop relative bg-transparent border-0 p-2 text-left cursor-pointer rounded-[12px] ${className ?? ''}`}
      data-hovered={hovered}
      aria-label={`Achievements Wall — ${achievements.data.length > 0 ? `${achievements.data.length} milestones available` : 'view milestones and awards'}`}
      whileHover={{ scale: 1.035 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >

      <div className="relative w-full h-full flex flex-col justify-between gap-[10px] p-[6px]">
        {/* Wall Header Plaque */}
        <div className="flex items-center justify-center gap-1.5">
          <span
            className="inline-block px-3 py-[3px] rounded-[2px] border-[1.6px] font-mono text-[8.5px] uppercase tracking-[0.2em] theme-transition"
            style={{
              background: isNight
                ? 'linear-gradient(180deg, #594626, #3C2E17)'
                : 'linear-gradient(180deg, #D5B16B, #B48A3E)',
              color: isNight ? '#F6E5BA' : '#24180A',
              borderColor: '#23180D',
              boxShadow: '0 3px 8px rgba(0,0,0,0.22)',
            }}
          >
            Achievements
          </span>
        </div>

        {/* Row 1: Two framed certificates / milestone plaques */}
        <div className="grid grid-cols-2 gap-[12px] items-start">
          {/* Large Portrait Frame */}
          <motion.div
            animate={{ y: hovered ? -3 : 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="p-[5px] rounded-[2px] border-[2px] border-[#20160F] theme-transition"
            style={{
              background: isNight
                ? 'linear-gradient(135deg, #4B3A2C, #2A2018)'
                : 'linear-gradient(135deg, #8B643F, #573C24)',
              boxShadow: hovered
                ? '0 14px 24px rgba(0,0,0,0.38)'
                : '0 6px 14px rgba(34,20,10,0.28)',
            }}
          >
            <div
              className="aspect-[4/4.6] p-[8px] flex flex-col justify-between theme-transition"
              style={{
                backgroundColor: isNight ? '#DFD4BE' : '#FBF5E8',
                color: '#231B14',
              }}
            >
              <div className="flex items-center justify-between">
                <Award className="w-4 h-4 text-[#A47128]" strokeWidth={1.8} />
                {featured[0] && (
                  <span className="font-mono text-[8px] text-[#6B5A45]">
                    {formatYear(featured[0].achieved_on)}
                  </span>
                )}
              </div>
              {featured[0] ? (
                <div className="font-serif text-[10.5px] leading-[1.2] font-semibold line-clamp-3">
                  {featured[0].title}
                </div>
              ) : (
                <div className="space-y-[4px]">
                  <div className="h-[3px] w-[78%] rounded bg-[#C7B89E]" />
                  <div className="h-[2.5px] w-[92%] rounded bg-[#D7CAB3]" />
                  <div className="h-[2.5px] w-[60%] rounded bg-[#D7CAB3]" />
                </div>
              )}
              {/* Wax seal stamp */}
              <div className="flex justify-end">
                <span className="w-3.5 h-3.5 rounded-full bg-[#9B3E2E] border border-[#5E2218]" />
              </div>
            </div>
          </motion.div>

          {/* Right stacked: Landscape plaque + pinned card */}
          <div className="flex flex-col gap-[12px]">
            <motion.div
              animate={{ y: hovered ? -2 : 0 }}
              transition={{ duration: 0.3, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="p-[4px] rounded-[2px] border-[2px] border-[#20160F] theme-transition"
              style={{
                background: isNight
                  ? 'linear-gradient(135deg, #5F4C2A, #362A15)'
                  : 'linear-gradient(135deg, #B8914B, #7D5C25)',
                boxShadow: '0 6px 12px rgba(26,16,8,0.28)',
              }}
            >
              <div
                className="aspect-[5/3.6] px-[7px] py-[6px] flex flex-col justify-between theme-transition"
                style={{
                  backgroundColor: isNight ? '#2D2A27' : '#F4EAD6',
                  color: isNight ? '#F1E6D0' : '#241B12',
                }}
              >
                <div className="flex items-center justify-between">
                  <Medal className="w-3.5 h-3.5 text-[#B68232]" strokeWidth={1.8} />
                  {featured[1] && (
                    <span className="font-mono text-[7.5px] opacity-75">
                      {formatYear(featured[1].achieved_on)}
                    </span>
                  )}
                </div>
                {featured[1] ? (
                  <p className="font-serif text-[9px] leading-tight font-medium line-clamp-2 m-0">
                    {featured[1].title}
                  </p>
                ) : (
                  <div className="space-y-[3px]">
                    <div className="h-[2.5px] w-[85%] rounded bg-[#C2B295]" />
                    <div className="h-[2px] w-[55%] rounded bg-[#C2B295] opacity-70" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Pinned parchment milestone note */}
            <motion.div
              animate={{ rotate: hovered ? 0 : 2.5, y: hovered ? -2 : 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative px-[8px] pt-[11px] pb-[8px] border-[1.5px] border-[#2C2117] theme-transition"
              style={{
                backgroundColor: isNight ? '#DDD0B5' : '#F7E7B8',
                color: '#281F15',
                boxShadow: '2px 6px 10px rgba(24,14,6,0.26)',
              }}
            >
              {/* Brass push-pin */}
              <span className="absolute -top-[4px] left-1/2 -translate-x-1/2 w-[7px] h-[7px] rounded-full bg-[#B4533C] border border-[#3E1912]" />
              {featured[2] ? (
                <p className="font-serif text-[8.8px] leading-[1.2] font-medium line-clamp-2 m-0">
                  {featured[2].title}
                </p>
              ) : (
                <div className="space-y-[3px]">
                  <div className="h-[2.5px] w-[90%] rounded bg-[#B59F74]" />
                  <div className="h-[2.5px] w-[62%] rounded bg-[#B59F74]" />
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Row 2: Framed fourth highlight + tiny ribbon badge */}
        <div className="flex items-center gap-[10px]">
          <motion.div
            animate={{ y: hovered ? -2 : 0 }}
            transition={{ duration: 0.3, delay: 0.08 }}
            className="flex-1 p-[4px] rounded-[2px] border-[2px] border-[#20160F] theme-transition"
            style={{
              background: isNight
                ? 'linear-gradient(135deg, #473628, #281E17)'
                : 'linear-gradient(135deg, #755133, #4A311E)',
              boxShadow: '0 6px 14px rgba(26,16,8,0.26)',
            }}
          >
            <div
              className="px-[9px] py-[7px] flex items-center justify-between gap-2 theme-transition"
              style={{
                backgroundColor: isNight ? '#E2D7C2' : '#FBF6EB',
                color: '#231A12',
              }}
            >
              {featured[3] ? (
                <>
                  <span className="font-serif text-[9.5px] font-medium truncate">
                    {featured[3].title}
                  </span>
                  <span className="font-mono text-[7.5px] text-[#6B5A45] shrink-0">
                    {formatYear(featured[3].achieved_on)}
                  </span>
                </>
              ) : (
                <div className="flex-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#B5893C]" />
                  <span className="font-serif italic text-[9.5px] text-[#5B4B3B]">
                    Gallery of Milestones
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Hanging ribbon rosette */}
          <div className="flex flex-col items-center shrink-0" aria-hidden="true">
            <div className="w-[26px] h-[26px] rounded-full bg-[#9E3C2D] border-[1.8px] border-[#23160E] flex items-center justify-center shadow-md">
              <span className="w-[14px] h-[14px] rounded-full bg-[#D9B15E] border border-[#5B4116]" />
            </div>
            <div className="flex gap-[3px] -mt-[3px]">
              <span className="w-[6px] h-[12px] bg-[#7D2B20] border border-[#23160E] rotate-[12deg]" />
              <span className="w-[6px] h-[12px] bg-[#7D2B20] border border-[#23160E] -rotate-[12deg]" />
            </div>
          </div>
        </div>

        {/* Row 3: Wooden Trophy Display Shelf */}
        <div className="relative pt-[14px]">
          {/* Brass Trophy Cup */}
          <motion.div
            animate={{ y: hovered ? -3 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-end justify-around px-3 mb-[1px]"
          >
            <div className="flex flex-col items-center">
              <Trophy
                className="w-9 h-9 drop-shadow-md"
                style={{ color: isNight ? '#E6C16E' : '#C28D33' }}
                strokeWidth={1.7}
              />
            </div>
            {/* Small framed miniature badge standing on shelf */}
            <div
              className="w-[46px] h-[34px] p-[3px] border-[1.8px] border-[#21160F] rounded-[2px] shadow-md"
              style={{
                background: isNight ? '#3C2D22' : '#704B2F',
              }}
            >
              <div
                className="w-full h-full flex items-center justify-center font-mono text-[9px] font-semibold"
                style={{
                  backgroundColor: isNight ? '#E5D8BF' : '#FAF3E4',
                  color: '#2B1F13',
                }}
              >
                {achievements.data.length > 0 ? `#${achievements.data.length}` : '★'}
              </div>
            </div>
          </motion.div>

          {/* Floating Wall Shelf Plank */}
          <div
            className="h-[10px] w-full rounded-[2px] border-[2px] border-[#1F150E] theme-transition"
            style={{
              background: isNight
                ? 'linear-gradient(180deg, #4B3728 0%, #2B1F16 100%)'
                : 'linear-gradient(180deg, #8F603C 0%, #5B3A22 100%)',
              boxShadow: '0 8px 16px rgba(18,12,6,0.34)',
            }}
          />
          <div className="flex justify-around -mt-[1px] px-4" aria-hidden="true">
            <span className="w-[5px] h-[11px] bg-[#2D1E13] rounded-b-[2px]" />
            <span className="w-[5px] h-[11px] bg-[#2D1E13] rounded-b-[2px]" />
          </div>
        </div>
      </div>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="prop-label left-1/2 -translate-x-1/2 -bottom-9"
        >
          Inspect Achievements →
        </motion.div>
      )}
    </motion.button>
  );
}
