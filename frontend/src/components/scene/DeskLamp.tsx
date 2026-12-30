import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export function DeskLamp({ className }: { className?: string }) {
  const { isNight, toggleTheme, lampBounceTick } = useTheme();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`interactive-prop relative bg-transparent border-0 p-0 cursor-pointer ${className ?? ''}`}
      data-hovered={hovered}
      aria-label={isNight ? 'Turn desk lamp off for Day Mode' : 'Turn desk lamp on for Night Mode'}
      aria-pressed={isNight}
      key={lampBounceTick}
      initial={{ rotate: lampBounceTick > 0 ? -3 : 0 }}
      animate={{ rotate: 0 }}
      whileHover={{ scale: 1.035 }}
      transition={{ type: 'spring', stiffness: 440, damping: 16 }}
      style={{ transformOrigin: '68% 92%' }}
    >
      <svg viewBox="0 0 128 172" className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="minLampBrass" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#EBD08A" />
            <stop offset="50%" stopColor="#C19143" />
            <stop offset="100%" stopColor="#7C561E" />
          </linearGradient>
          <linearGradient id="minLampShade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isNight ? '#2C2F37' : '#32302E'} />
            <stop offset="100%" stopColor="#141518" />
          </linearGradient>
          <radialGradient id="minBulbBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDE8" stopOpacity="1" />
            <stop offset="30%" stopColor="#FCD34D" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="86" cy="166" rx="30" ry="5" fill="rgba(12, 8, 4, 0.32)" />

        {/* Ambient bulb halo centered cleanly at the re-angled shade opening (36, 58) */}
        <circle
          cx="36"
          cy="58"
          r="52"
          fill="url(#minBulbBloom)"
          className="theme-transition"
          style={{ opacity: isNight ? 0.92 : 0 }}
        />

        {/* Sleek matte-black articulated arms meeting dead-center at shade neck pivot (52, 34) */}
        <line x1="86" y1="156" x2="104" y2="92" stroke="#1C1A18" strokeWidth="5.4" strokeLinecap="round" />
        <line x1="104" y1="92" x2="52" y2="34" stroke="#1C1A18" strokeWidth="4.8" strokeLinecap="round" />
        <line x1="99" y1="96" x2="48" y2="39" stroke={isNight ? '#4F5563' : '#6A655E'} strokeWidth="1.2" opacity="0.7" />

        {/* Brass pivot joints */}
        <circle cx="104" cy="92" r="5" fill="url(#minLampBrass)" stroke="#171411" strokeWidth="1.6" />
        <circle cx="52" cy="34" r="4.4" fill="url(#minLampBrass)" stroke="#171411" strokeWidth="1.6" />

        {/*
          Clockwise +34° rotation around neck socket (52, 34):
          Open shade rim aims cleanly DOWNWARD and LEFT (inward toward laptop, coffee mug, and character).
          Transformed rim endpoints: left=(10.9, 41.3), center=(35.8, 58.0), right=(60.7, 74.8).
        */}
        <g transform="rotate(34 52 34)">
          <ellipse
            cx="52"
            cy="63"
            rx="10"
            ry="6.5"
            fill={isNight ? '#FFF8C4' : '#E7E0CE'}
            stroke={isNight ? '#F59E0B' : '#968B78'}
            strokeWidth="1.2"
          />
          <rect x="46" y="24" width="12" height="10" rx="2.5" fill="url(#minLampBrass)" stroke="#161412" strokeWidth="1.6" />
          <path
            d="M22 63 L41 32 L63 32 L82 63 Z"
            fill="url(#minLampShade)"
            stroke="#111214"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse
            cx="52"
            cy="63"
            rx="30"
            ry="4.6"
            fill={isNight ? '#FDE68A' : '#3E3A36'}
            stroke="#111214"
            strokeWidth="1.6"
          />
        </g>

        {/* Minimal weighted disk base */}
        <path
          d="M60 160 C60 152 112 152 112 160 L114 166 L58 166 Z"
          fill={isNight ? '#2B2F39' : '#2E2B28'}
          stroke="#121110"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <rect x="81" y="148" width="10" height="8" rx="1.5" fill="url(#minLampBrass)" stroke="#14110E" strokeWidth="1.4" />
        <circle cx="69" cy="159" r="2.2" fill={isNight ? '#FACC15' : '#9E4735'} />
      </svg>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="prop-label left-1/2 -translate-x-1/2 -top-7"
        >
          {isNight ? 'Day Light' : 'Lamp On'}
        </motion.div>
      )}
    </motion.button>
  );
}
