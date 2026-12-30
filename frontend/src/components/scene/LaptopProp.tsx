import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface LaptopPropProps {
  onClick: () => void;
  className?: string;
}

/**
 * Laptop oriented NATURALLY toward the seated character.
 * Visitors see the sleek angled matte-graphite back of the lid adorned with
 * 3 tiny tasteful monochrome developer stickers (`>_`, git branch, cloud/node)
 * and a faint cool screen glow spilling toward the character's face & desk.
 */
export function LaptopProp({ onClick, className }: LaptopPropProps) {
  const { isNight } = useTheme();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`interactive-prop relative bg-transparent border-0 p-0 cursor-pointer ${className ?? ''}`}
      data-hovered={hovered}
      aria-label="Open Developer Workspace — Projects, Certifications, Work Experience, Skills, and Resume"
      whileHover={{ scale: 1.04, y: -1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox="0 0 148 92" className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          {/* Faint screen glow spilling LEFT toward the character's face & hands */}
          <radialGradient id="screenBackSpill" cx="12%" cy="46%" r="72%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity={isNight ? '0.52' : '0.18'} />
            <stop offset="55%" stopColor="#60A5FA" stopOpacity={isNight ? '0.18' : '0.05'} />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lidOuterMetal" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={isNight ? '#3D4454' : '#3C3F46'} />
            <stop offset="55%" stopColor={isNight ? '#282D38' : '#26292E'} />
            <stop offset="100%" stopColor={isNight ? '#191C24' : '#181A1E'} />
          </linearGradient>
          <linearGradient id="lidEdgeRim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9BA3B4" />
            <stop offset="100%" stopColor="#4F5562" />
          </linearGradient>
        </defs>

        {/* Faint screen light radiating left onto desk and character */}
        <ellipse cx="26" cy="48" rx="68" ry="38" fill="url(#screenBackSpill)" />

        {/* Desk grounding shadow */}
        <ellipse cx="74" cy="84" rx="64" ry="5.5" fill="rgba(12, 8, 4, 0.34)" />

        {/* Lower aluminum chassis wedge extending left toward the character */}
        <path
          d="M12 72 L106 74 L132 82 L32 83 Z"
          fill={isNight ? '#3B414F' : '#555860'}
          stroke="#111216"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M12 72 L32 83 L132 82 L132 86 L30 87 L11 76 Z"
          fill="#22252C"
          stroke="#111216"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Sleek angled BACK of the laptop lid (facing visitor!) */}
        {/* Thin front-side glowing screen edge sliver */}
        <path
          d="M36 14 L40 14 L52 75 L47 75 Z"
          fill="#BAE6FD"
          opacity={isNight ? 0.65 : 0.32}
        />
        <path
          d="M38 14 C38 11 40 9 44 10 L132 20 C136 20.5 137 23 136 27 L124 81 L46 79 Z"
          fill="url(#lidOuterMetal)"
          stroke="#111216"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Crisp top chamfer highlight */}
        <path
          d="M42 12 L131 22"
          fill="none"
          stroke="url(#lidEdgeRim)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* Subtle brushed sheen diagonal */}
        <polygon points="44,11 78,15 58,79 46,79" fill="rgba(255,255,255,0.055)" />

        {/* === 3 Tiny Tasteful Monochrome Developer Stickers on the Lid Back === */}
        {/* Sticker 1: Terminal prompt `>_` */}
        <g transform="translate(64, 30) rotate(5)">
          <rect
            x="0"
            y="0"
            width="17"
            height="12"
            rx="2"
            fill="#EAE6DF"
            opacity="0.88"
            stroke="#151518"
            strokeWidth="0.6"
          />
          <text
            x="8.5"
            y="8.7"
            textAnchor="middle"
            fill="#17171A"
            fontSize="6.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            &gt;_
          </text>
        </g>

        {/* Sticker 2: Minimal Git branch icon */}
        <g transform="translate(92, 42) rotate(-7)">
          <circle cx="8" cy="8" r="7.5" fill="#17171A" stroke="#EAE6DF" strokeWidth="1.1" opacity="0.9" />
          <line x1="6" y1="4.5" x2="6" y2="11.5" stroke="#EAE6DF" strokeWidth="1.2" />
          <path d="M6 9.5 Q10 9.5 10 6" fill="none" stroke="#EAE6DF" strokeWidth="1.2" />
          <circle cx="6" cy="4.8" r="1.3" fill="#EAE6DF" />
          <circle cx="6" cy="11.2" r="1.3" fill="#EAE6DF" />
          <circle cx="10" cy="5.8" r="1.3" fill="#EAE6DF" />
        </g>

        {/* Sticker 3: Minimal geometric cloud/hex node mark */}
        <g transform="translate(74, 54) rotate(4)">
          <polygon
            points="7,0 13,3.5 13,10.5 7,14 1,10.5 1,3.5"
            fill="none"
            stroke="#EAE6DF"
            strokeWidth="1.2"
            opacity="0.78"
          />
          <circle cx="7" cy="7" r="2.1" fill="#EAE6DF" opacity="0.78" />
        </g>

      </svg>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="prop-label left-1/2 -translate-x-1/2 -top-7 font-mono text-[10.5px]"
        >
          open workspace ~/
        </motion.div>
      )}
    </motion.button>
  );
}
