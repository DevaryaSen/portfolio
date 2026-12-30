import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLiveDate } from '../../hooks/useLiveDate';
import { useTheme } from '../../context/ThemeContext';

/**
 * Ultra-clean minimalist standing flip calendar displaying live real-world date.
 * Clean weekday, bold day number, restrained month label — zero clutter.
 */
export function DeskCalendar({ className }: { className?: string }) {
  const { monthShort, dayNumber, weekdayShort, weekdayLong, monthLong, year } = useLiveDate();
  const { isNight } = useTheme();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={`relative select-none ${className ?? ''}`}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      aria-label={`Today is ${weekdayLong}, ${monthLong} ${dayNumber}, ${year}`}
      role="img"
      whileHover={{ scale: 1.045, y: -2 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative w-full h-full">
        {/* Soft grounded desk shadow */}
        <div
          className="absolute -bottom-[2px] left-[8%] right-[6%] h-[7px] rounded-full blur-[2px]"
          style={{ backgroundColor: 'rgba(10, 8, 5, 0.3)' }}
        />

        {/* Slim matte walnut backing stand */}
        <div
          className="absolute inset-x-[6%] top-[6%] bottom-0 rounded-[3px] border-[1.5px] border-[#1A140F] theme-transition"
          style={{
            backgroundColor: isNight ? '#2C231D' : '#5E4634',
          }}
        />

        {/* Clean Swiss-typography paper sheet */}
        <div
          className="relative mx-auto w-[86%] h-[88%] mt-[4%] rounded-[2px] border-[1.5px] border-[#1D1712] flex flex-col items-center justify-between py-[6px] theme-transition"
          style={{
            backgroundColor: isNight ? '#EAE3D6' : '#FCFAF5',
            color: '#1A1613',
            boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
          }}
        >
          {/* Minimal weekday */}
          <span className="font-mono text-[6.8px] tracking-[0.18em] text-[#7D7162] leading-none">
            {weekdayShort}
          </span>
          {/* Bold crisp day number */}
          <span className="font-serif font-semibold text-[25px] leading-none tracking-[-0.03em]">
            {dayNumber}
          </span>
          {/* Restrained month label */}
          <span className="font-mono text-[6.8px] tracking-[0.18em] text-[#9A4B37] font-medium leading-none">
            {monthShort}
          </span>
        </div>
      </div>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="prop-label left-1/2 -translate-x-1/2 -top-7 font-mono text-[10px]"
        >
          {weekdayLong}, {monthLong} {dayNumber}
        </motion.div>
      )}
    </motion.div>
  );
}
