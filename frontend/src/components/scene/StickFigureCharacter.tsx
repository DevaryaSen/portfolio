import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInteractiveOutline } from '../../context/InteractiveOutlineProvider';
import { useTheme } from '../../context/ThemeContext';

interface StickFigureCharacterProps {
  onClick: () => void;
  className?: string;
}

export function StickFigureCharacter({ onClick, className }: StickFigureCharacterProps) {
  const { phase, showSpeechBubble } = useInteractiveOutline();
  const { isNight } = useTheme();
  const [hovered, setHovered] = useState(false);

  const isGreeting = phase === 'greeting';
  const isTyping = phase === 'typing';

  const strokeColor = isNight ? '#F2ECE0' : '#1B1815';
  const headFill = isNight ? '#1E2538' : '#FAF7F0';
  const hairColor = isNight ? '#0F121B' : '#1D1916';
  const hoodieFill = isNight ? '#2B3242' : '#2E3136';
  const hoodieStroke = isNight ? '#F2ECE0' : '#161412';
  const chairWood = isNight ? '#2D2622' : '#4E3D31';
  const chairDark = isNight ? '#1A1614' : '#31261E';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`interactive-prop relative bg-transparent border-0 p-0 cursor-pointer ${className ?? ''}`}
      data-hovered={hovered}
      aria-label="About Me and Skills — click to inspect biography and stack"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Crisp, dry, witty speech bubble */}
      <AnimatePresence>
        {showSpeechBubble && (
          <motion.div
            initial={{ opacity: 0, scale: 0.78, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -6 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -top-[58px] left-[30%] -translate-x-1/2 z-40"
            role="status"
            aria-live="polite"
          >
            <div
              className="relative px-3.5 py-2 rounded-[14px] border-[1.8px] font-sans text-[12.5px] font-medium tracking-[-0.01em] whitespace-nowrap shadow-xl"
              style={{
                backgroundColor: isNight ? '#F7F2E7' : '#FFFFFF',
                color: '#181512',
                borderColor: '#181512',
              }}
            >
              Hi.
              <svg
                width="12"
                height="10"
                viewBox="0 0 12 10"
                className="absolute -bottom-[9px] left-[52%]"
                aria-hidden="true"
              >
                <path
                  d="M1 0 Q4 7 0 9 Q7 7 11 0 Z"
                  fill={isNight ? '#F7F2E7' : '#FFFFFF'}
                  stroke="#181512"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <rect x="0" y="-2" width="11" height="4" fill={isNight ? '#F7F2E7' : '#FFFFFF'} />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 168 296"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="subtleFaceScreenGlow" cx="90%" cy="55%" r="65%">
            <stop
              offset="0%"
              stopColor="#93C5FD"
              stopOpacity={isNight ? '0.44' : '0.16'}
            />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lampShoulderGlow" cx="95%" cy="18%" r="72%">
            <stop offset="0%" stopColor="#FCD34D" stopOpacity={isNight ? '0.42' : '0'} />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Minimalist Mid-Century Desk Chair */}
        <g className="theme-transition">
          <rect x="20" y="114" width="10" height="80" rx="3" fill={chairWood} stroke="#14110F" strokeWidth="1.8" />
          <path
            d="M12 118 C12 108 42 108 42 118 L42 138 L12 138 Z"
            fill={chairWood}
            stroke="#14110F"
            strokeWidth="1.8"
          />
          <rect x="18" y="182" width="66" height="10" rx="3" fill={chairWood} stroke="#14110F" strokeWidth="1.8" />
          {/* Slim tapered legs reaching hardwood floor under desk */}
          <line x1="25" y1="192" x2="16" y2="282" stroke={chairDark} strokeWidth="4.6" strokeLinecap="round" />
          <line x1="76" y1="192" x2="84" y2="282" stroke={chairDark} strokeWidth="4.6" strokeLinecap="round" />
          <line x1="20" y1="246" x2="80" y2="246" stroke={chairDark} strokeWidth="2.8" />
        </g>

        {/* Seated Stick Figure — elevated minimalist auteur proportions */}
        <motion.g
          animate={{
            rotate: isGreeting ? -5 : isTyping ? 6 : 2,
            y: isTyping ? [0, -1.4, 0] : [0, -0.8, 0],
          }}
          transition={{
            rotate: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            y: {
              duration: isTyping ? 2.7 : 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          style={{ transformOrigin: '58px 180px' }}
        >
          {/* Seated thighs, calves & clean minimalist sneakers */}
          <path
            d="M58 182 L94 188 L100 274"
            fill="none"
            stroke={strokeColor}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="theme-transition"
          />
          <path
            d="M58 182 L86 192 L90 276"
            fill="none"
            stroke={strokeColor}
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
            className="theme-transition"
          />
          <path
            d="M98 274 L115 276"
            stroke={strokeColor}
            strokeWidth="5"
            strokeLinecap="round"
            className="theme-transition"
          />

          {/* Minimalist hoodie torso silhouette with subtle collar drape */}
          <path
            d="M44 102 Q58 92 74 100 L82 152 Q64 162 46 154 Z"
            fill={hoodieFill}
            stroke={hoodieStroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
            className="theme-transition"
          />
          {/* Subtle hood rim behind neck */}
          <path
            d="M46 98 Q42 84 58 84 Q70 84 74 96"
            fill={hoodieFill}
            stroke={hoodieStroke}
            strokeWidth="1.7"
          />
          {/* Faint waist/seat spine connection */}
          <line
            x1="58"
            y1="154"
            x2="58"
            y2="182"
            stroke={strokeColor}
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          {/* Headphones casually resting around his neck */}
          <g aria-hidden="true">
            <path
              d="M49 95 Q61 107 75 95"
              fill="none"
              stroke={isNight ? '#D4CEC2' : '#1E1B18'}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <ellipse
              cx="53"
              cy="101"
              rx="4.2"
              ry="6"
              transform="rotate(-18 53 101)"
              fill={isNight ? '#3A3F50' : '#1E1B18'}
              stroke={isNight ? '#E6DEC8' : '#7A746C'}
              strokeWidth="1"
            />
            <ellipse
              cx="70"
              cy="101"
              rx="4.2"
              ry="6"
              transform="rotate(20 70 101)"
              fill={isNight ? '#3A3F50' : '#1E1B18'}
              stroke={isNight ? '#E6DEC8' : '#7A746C'}
              strokeWidth="1"
            />
          </g>

          {/* Right Arm (rolled-sleeve reach right into laptop keyboard edge) */}
          <motion.path
            animate={
              isTyping
                ? {
                    d: [
                      'M72 108 L104 139 L136 146',
                      'M72 108 L103 136 L135 143',
                      'M72 108 L104 139 L136 146',
                    ],
                  }
                : { d: 'M72 108 L102 141 L132 148' }
            }
            transition={
              isTyping
                ? { duration: 0.36, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
            }
            fill="none"
            stroke={strokeColor}
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none theme-transition"
          />

          {/* Left Arm (relaxed wave toward visitor during first-visit greeting, then types right at laptop keyboard) */}
          <motion.path
            animate={
              isGreeting
                ? {
                    d: [
                      'M50 108 L26 88 L16 54',
                      'M50 108 L24 85 L28 48',
                      'M50 108 L26 88 L14 52',
                      'M50 108 L24 85 L26 50',
                    ],
                  }
                : isTyping
                  ? {
                      d: [
                        'M52 108 L88 142 L128 148',
                        'M52 108 L89 139 L130 145',
                        'M52 108 L88 142 L128 148',
                      ],
                    }
                  : { d: 'M52 108 L86 144 L122 150' }
            }
            transition={
              isGreeting
                ? { duration: 1.65, repeat: 1, ease: 'easeInOut' }
                : isTyping
                  ? { duration: 0.43, delay: 0.14, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
            }
            fill="none"
            stroke={strokeColor}
            strokeWidth="4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none theme-transition"
          />

          {/* Head (turns toward visitor during greeting & hover, back to laptop while typing) */}
          <motion.g
            animate={{
              rotate: hovered || isGreeting ? -10 : isTyping ? 5 : 0,
            }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '62px 86px' }}
          >
            <line
              x1="61"
              y1="92"
              x2="62"
              y2="80"
              stroke={strokeColor}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <circle
              cx="63"
              cy="56"
              r="24"
              fill={headFill}
              stroke={strokeColor}
              strokeWidth="3.6"
              className="theme-transition"
            />
            {/* Soft glowing screen light pulsing softly on face while working */}
            <motion.circle
              cx="63"
              cy="56"
              r="22"
              fill="url(#subtleFaceScreenGlow)"
              animate={isTyping ? { opacity: [0.6, 1, 0.7] } : { opacity: 0.35 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="63" cy="56" r="22" fill="url(#lampShoulderGlow)" />

            {/*
              Moderately Receded Hairline — crisp, self-assured auteur silhouette.
              Clean open forehead & softly receding temple sweep into dark side/crown hair.
            */}
            <path
              d="M40 53 C38 35 49 28 60 31 C54 36 52 43 50 52 C46 51 43 52 40 53 Z"
              fill={hairColor}
            />
            <path
              d="M48 33 C56 27 72 28 77 35 C71 34 65 35 59 40 C55 37 52 34 48 33 Z"
              fill={hairColor}
            />
            <path
              d="M43 40 Q50 32 59 33"
              fill="none"
              stroke={isNight ? '#444C62' : '#4E443A'}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Minimal ear */}
            <path
              d="M40 56 C35 56 35 65 41 65"
              fill={headFill}
              stroke={strokeColor}
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Expressive minimalist face — glances over shoulder on hover/greeting */}
            <motion.g
              animate={{
                x: hovered || isGreeting ? -6 : 3,
                y: hovered ? -1.5 : isTyping ? 2.5 : 0,
              }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Wry raised brow on hover */}
              <path
                d={hovered ? 'M65 47 Q70 43.5 74 47' : 'M65 49 Q69 47.5 73 49'}
                fill="none"
                stroke={strokeColor}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="67" cy="54" r="2.1" fill={strokeColor} />
              <circle cx="76" cy="54" r="2.1" fill={strokeColor} />
              <path
                d={
                  isGreeting
                    ? 'M64 65 Q70 71 77 64'
                    : hovered
                      ? 'M66 65 Q71 68 77 63'
                      : 'M67 66 Q72 68 75 66'
                }
                fill="none"
                stroke={strokeColor}
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </motion.g>
          </motion.g>
        </motion.g>

      </svg>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="prop-label left-1/2 -translate-x-1/2 -top-8"
        >
          About Me &amp; Skills
        </motion.div>
      )}
    </motion.button>
  );
}
