import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export function CoffeeMug({ className }: { className?: string }) {
  const { isNight } = useTheme();
  const [burstCount, setBurstCount] = useState(0);
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setBurstCount((c) => c + 1)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`relative bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none ${className ?? ''}`}
      aria-label="Coffee mug — fuel"
    >
      <svg viewBox="0 0 58 72" className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="stonewareMug" x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0%" stopColor={isNight ? '#CFC7B8' : '#F4EFE5'} />
            <stop offset="72%" stopColor={isNight ? '#AFA697' : '#DFD7C8'} />
            <stop offset="100%" stopColor={isNight ? '#82796C' : '#BCAE9B'} />
          </linearGradient>
        </defs>

        {/* Delicate continuous steam wisps */}
        <g stroke={isNight ? '#FDE68A' : '#FFFFFF'} strokeLinecap="round" fill="none">
          {[0, 1].map((idx) => (
            <path
              key={idx}
              d={
                idx === 0
                  ? 'M22 30 Q16 18 24 8 Q29 0 23 -8'
                  : 'M32 28 Q38 16 30 6 Q25 -2 32 -10'
              }
              strokeWidth={hovered ? 2.1 : 1.6}
              style={{
                opacity: 0,
                animation: `steamRise ${2.9 + idx * 0.6}s ease-in-out ${idx * 0.9}s infinite`,
              }}
            />
          ))}
        </g>

        {burstCount > 0 && (
          <motion.g
            key={burstCount}
            initial={{ opacity: 0.85, y: 0, scale: 0.72 }}
            animate={{ opacity: 0, y: -34, scale: 1.4 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '27px 24px' }}
          >
            <circle cx="22" cy="22" r="4.5" fill={isNight ? '#FEF3C7' : '#FFFFFF'} opacity="0.52" />
            <circle cx="31" cy="18" r="5" fill={isNight ? '#FEF3C7' : '#FFFFFF'} opacity="0.45" />
          </motion.g>
        )}

        <ellipse cx="28" cy="67" rx="20" ry="4" fill="rgba(12, 8, 4, 0.28)" />

        {/* Matte stoneware handle */}
        <path
          d="M40 42 C51 42 51 57 39 57"
          fill="none"
          stroke="#1E1813"
          strokeWidth="5.4"
          strokeLinecap="round"
        />
        <path
          d="M40 42 C51 42 51 57 39 57"
          fill="none"
          stroke="url(#stonewareMug)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Cylindrical matte mug */}
        <path
          d="M12 36 L42 36 L41 62 C40 65.5 35.5 67.5 27 67.5 C18.5 67.5 14 65.5 13 62 Z"
          fill="url(#stonewareMug)"
          stroke="#1E1813"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Rim & coffee */}
        <ellipse cx="27" cy="36" rx="15" ry="3.8" fill="#E9E2D4" stroke="#1E1813" strokeWidth="1.7" />
        <ellipse cx="27" cy="36.4" rx="12.5" ry="2.6" fill="#321F13" />
      </svg>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="prop-label left-1/2 -translate-x-1/2 -top-6 font-mono text-[10px]"
        >
          fuel
        </motion.div>
      )}
    </button>
  );
}
