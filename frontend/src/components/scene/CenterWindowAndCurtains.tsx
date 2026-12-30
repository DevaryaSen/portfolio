import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const STARS = [
  { x: 54, y: 56, r: 1.5, d: 0.2 },
  { x: 108, y: 42, r: 1.1, d: 1.1 },
  { x: 158, y: 82, r: 1.6, d: 1.8 },
  { x: 220, y: 38, r: 1.2, d: 0.6 },
  { x: 274, y: 66, r: 1.5, d: 2.2 },
  { x: 332, y: 44, r: 1.2, d: 0.9 },
  { x: 378, y: 90, r: 1.6, d: 1.5 },
  { x: 74, y: 128, r: 1.0, d: 2.5 },
  { x: 196, y: 118, r: 1.2, d: 0.4 },
  { x: 298, y: 132, r: 1.1, d: 1.9 },
  { x: 364, y: 158, r: 1.0, d: 0.8 },
  { x: 128, y: 184, r: 1.2, d: 1.3 },
  { x: 248, y: 176, r: 1.0, d: 2.6 },
  { x: 88, y: 214, r: 1.1, d: 0.7 },
  { x: 344, y: 224, r: 1.3, d: 1.6 },
];

export function CenterWindowAndCurtains({ className }: { className?: string }) {
  const { isNight, curtainOpenness, setCurtainOpenness, toggleCurtain } = useTheme();
  const [hovered, setHovered] = useState(false);

  const dragStartRef = useRef<{ x: number; startOpenness: number; moved: boolean } | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const handlePointerDown = (event: React.PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartRef.current = {
      x: event.clientX,
      startOpenness: curtainOpenness,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent) => {
    if (!dragStartRef.current || !frameRef.current) return;
    const dx = event.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 6) dragStartRef.current.moved = true;
    if (dragStartRef.current.moved) {
      const width = frameRef.current.getBoundingClientRect().width || 440;
      const delta = (dx / (width * 0.52)) * -1;
      setCurtainOpenness(dragStartRef.current.startOpenness + delta);
    }
  };

  const handlePointerUp = (event: React.PointerEvent) => {
    if (!dragStartRef.current) return;
    const didMove = dragStartRef.current.moved;
    dragStartRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!didMove) toggleCurtain();
  };

  // Flanking curtains glide cleanly from narrow gathered folds (open) to full meeting center (closed)
  const panelWidth = 212 - curtainOpenness * 144; // open: 68px, closed: 212px (inside 440px total width)
  const leftEnd = 10 + panelWidth;
  const rightStart = 430 - panelWidth;
  const isClosed = curtainOpenness < 0.25;

  return (
    <div
      ref={frameRef}
      className={`interactive-prop interactive-prop-scale relative select-none ${className ?? ''}`}
      data-hovered={hovered}
      role="button"
      tabIndex={0}
      aria-label={
        isClosed
          ? 'Open center window curtains'
          : 'Close center window curtains to dim the studio'
      }
      aria-pressed={isClosed}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCurtain();
        }
      }}
      style={{ touchAction: 'none' }}
    >
      <svg viewBox="0 0 440 432" className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="centerSkyDay" x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stopColor="#8DB8D6" />
            <stop offset="48%" stopColor="#C8DFEC" />
            <stop offset="85%" stopColor="#F4EBD7" />
            <stop offset="100%" stopColor="#EFE0BE" />
          </linearGradient>
          <linearGradient id="centerSkyNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090F22" />
            <stop offset="52%" stopColor="#141F3D" />
            <stop offset="100%" stopColor="#202D50" />
          </linearGradient>
          <radialGradient id="centerSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF0" stopOpacity="1" />
            <stop offset="28%" stopColor="#FFE9A3" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#F6CA72" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F6CA72" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="centerMoonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F8FAFF" stopOpacity="0.95" />
            <stop offset="34%" stopColor="#C7D7FF" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#8BA6F0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="shootingStarTrail" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="ufoBeam" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="linenLeft" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={isNight ? '#2B2B38' : '#D9CFC0'} />
            <stop offset="28%" stopColor={isNight ? '#38384A' : '#E7DFD2'} />
            <stop offset="56%" stopColor={isNight ? '#252634' : '#CBC0AF'} />
            <stop offset="82%" stopColor={isNight ? '#3B3A4D' : '#E9E2D5'} />
            <stop offset="100%" stopColor={isNight ? '#20212E' : '#BFB3A0'} />
          </linearGradient>
          <linearGradient id="linenRight" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor={isNight ? '#2B2B38' : '#D9CFC0'} />
            <stop offset="28%" stopColor={isNight ? '#38384A' : '#E7DFD2'} />
            <stop offset="56%" stopColor={isNight ? '#252634' : '#CBC0AF'} />
            <stop offset="82%" stopColor={isNight ? '#3B3A4D' : '#E9E2D5'} />
            <stop offset="100%" stopColor={isNight ? '#20212E' : '#BFB3A0'} />
          </linearGradient>
          <linearGradient id="rodMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isNight ? '#4C5162' : '#4A433D'} />
            <stop offset="50%" stopColor={isNight ? '#2D313D' : '#26221F'} />
            <stop offset="100%" stopColor="#141315" />
          </linearGradient>
          <clipPath id="centerGlassClip">
            <rect x="34" y="28" width="372" height="378" rx="2" />
          </clipPath>
        </defs>

        {/* Subtle recessed architectural wall shadow */}
        <rect
          x="28"
          y="22"
          width="384"
          height="392"
          rx="3"
          fill="rgba(16, 12, 8, 0.16)"
          transform="translate(0, 6)"
        />

        {/* Slim Swiss-modern outer casing */}
        <rect
          x="26"
          y="20"
          width="388"
          height="394"
          rx="2"
          fill={isNight ? '#1D2231' : '#3C3530'}
          stroke="#151210"
          strokeWidth="2"
          className="theme-transition"
        />

        {/* Sky & Horizon Layer */}
        <g clipPath="url(#centerGlassClip)">
          <rect
            x="34"
            y="28"
            width="372"
            height="378"
            fill="url(#centerSkyDay)"
            className="theme-transition"
            style={{ opacity: isNight ? 0 : 1 }}
          />
          <rect
            x="34"
            y="28"
            width="372"
            height="378"
            fill="url(#centerSkyNight)"
            className="theme-transition"
            style={{ opacity: isNight ? 1 : 0 }}
          />

          {/* Sun (Day) */}
          <g
            style={{
              opacity: isNight ? 0 : 1,
              transform: isNight ? 'translateY(40px)' : 'translateY(0px)',
              transition: 'opacity 700ms ease, transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <circle cx="220" cy="148" r="96" fill="url(#centerSunGlow)" />
            <circle cx="220" cy="148" r="28" fill="#FFFDF2" />
          </g>

          {/* Minimal drifting clouds (Day) */}
          <g
            style={{
              opacity: isNight ? 0 : 0.78,
              transition: 'opacity 700ms ease',
            }}
          >
            <g style={{ animation: 'cloudDrift 32s ease-in-out infinite alternate' }}>
              <path
                d="M72 192 C72 178 90 172 104 179 C114 162 142 162 152 178 C168 176 180 186 178 198 L74 198 Z"
                fill="#FFFDF8"
                opacity="0.88"
              />
            </g>
            <g style={{ animation: 'cloudDrift 42s ease-in-out -12s infinite alternate-reverse' }}>
              <path
                d="M276 238 C276 226 292 220 304 226 C312 212 336 212 344 226 C356 226 364 234 362 244 L276 244 Z"
                fill="#FFFBF2"
                opacity="0.72"
              />
            </g>
          </g>

          {/* Moon & Stars (Night) */}
          <g
            style={{
              opacity: isNight ? 1 : 0,
              transform: isNight ? 'translateY(0px)' : 'translateY(-32px)',
              transition: 'opacity 750ms ease, transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {STARS.map((star, idx) => (
              <circle
                key={idx}
                cx={star.x}
                cy={star.y}
                r={star.r}
                fill="#F4F6FF"
                style={{
                  transformOrigin: `${star.x}px ${star.y}px`,
                  animation: `starTwinkle ${3.1 + (idx % 4) * 0.65}s ease-in-out ${star.d}s infinite`,
                }}
              />
            ))}
            <circle cx="290" cy="118" r="78" fill="url(#centerMoonGlow)" />
            <circle cx="290" cy="118" r="24" fill="#F4F6FF" />
            <circle cx="301" cy="110" r="21" fill="#121D38" />

            {/* Occasional sleek shooting stars streaking gracefully across the night sky */}
            <g
              style={{
                transformOrigin: '104px 72px',
                animation: 'shootingStar 19s ease-out 4s infinite',
              }}
            >
              <line x1="60" y1="68" x2="128" y2="108" stroke="url(#shootingStarTrail)" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="128" cy="108" r="1.8" fill="#FFFFFF" />
            </g>
            <g
              style={{
                transformOrigin: '240px 58px',
                animation: 'shootingStar 27s ease-out 13s infinite',
              }}
            >
              <line x1="196" y1="54" x2="256" y2="90" stroke="url(#shootingStarTrail)" strokeWidth="1.3" strokeLinecap="round" />
              <circle cx="256" cy="90" r="1.5" fill="#FFFFFF" />
            </g>

            {/* Understated, deadpan minimalist UFO gliding across the night sky every ~45s */}
            <g
              style={{
                animation: 'ufoDrift 45s linear 2s infinite',
              }}
            >
              <g transform="translate(22, 162)">
                {/* Faint understated tractor-beam haze */}
                <polygon
                  points="-5,3 5,3 14,34 -14,34"
                  fill="url(#ufoBeam)"
                  opacity="0.32"
                />
                {/* Glass dome */}
                <path
                  d="M-6 -1 C-6 -7 6 -7 6 -1 Z"
                  fill="#B9D7FF"
                  opacity="0.72"
                />
                {/* Minimal saucer hull */}
                <ellipse cx="0" cy="0" rx="14" ry="3.6" fill="#9AA5BC" stroke="#0F172A" strokeWidth="0.7" />
                <ellipse cx="0" cy="1.6" rx="7" ry="1.8" fill="#525E75" />
                {/* 3 quiet pinhead rim lights */}
                <circle cx="-7" cy="0.6" r="1" fill="#FDE68A" />
                <circle cx="0" cy="1.2" r="1" fill="#93C5FD" />
                <circle cx="7" cy="0.6" r="1" fill="#FDE68A" />
              </g>
            </g>
          </g>

          {/* Quiet distant architectural treeline / horizon silhouette */}
          <path
            d="M34 338 Q128 310 220 330 T406 318 L406 406 L34 406 Z"
            fill={isNight ? '#0E1529' : '#9AA9A0'}
            className="theme-transition"
          />
          <path
            d="M34 358 Q154 338 264 356 T406 346 L406 406 L34 406 Z"
            fill={isNight ? '#090E1D' : '#6A7B73'}
            className="theme-transition"
          />
          {/* Minimal distant rooftop chimney line */}
          <path
            d="M84 364 L84 344 L112 344 L112 364 Z M100 344 L100 336 L106 336 L106 344 Z M318 358 L318 338 L352 338 L352 358 Z"
            fill={isNight ? '#070B16' : '#53625C'}
            className="theme-transition"
          />

          {/* Whisper-subtle glass reflection streaks */}
          <polygon points="74,28 118,28 34,218 34,132" fill="rgba(255,255,255,0.09)" />
          <polygon points="148,28 164,28 34,324 34,290" fill="rgba(255,255,255,0.05)" />
        </g>

        {/* Crisp slender steel mullions (2×2 gallery grid) */}
        <rect x="34" y="28" width="372" height="378" fill="none" stroke="#181513" strokeWidth="2" />
        <rect x="217" y="28" width="6" height="378" fill={isNight ? '#1D2231' : '#3C3530'} stroke="#151210" strokeWidth="1" />
        <rect x="34" y="214" width="372" height="6" fill={isNight ? '#1D2231' : '#3C3530'} stroke="#151210" strokeWidth="1" />

        {/* Subtle window dim tint when curtains close */}
        <rect
          x="34"
          y="28"
          width="372"
          height="378"
          fill={isNight ? '#070912' : '#2E261E'}
          style={{
            opacity: (1 - curtainOpenness) * 0.34,
            transition: 'opacity 420ms ease',
            pointerEvents: 'none',
          }}
        />

        {/* Minimal projecting sill */}
        <rect
          x="16"
          y="406"
          width="408"
          height="11"
          rx="1.5"
          fill={isNight ? '#262938' : '#CFC6B6'}
          stroke="#191614"
          strokeWidth="1.8"
          className="theme-transition"
        />

        {/* Minimal matte curtain rod + finials */}
        <rect x="0" y="9" width="440" height="6" rx="3" fill="url(#rodMetal)" />
        <circle cx="-1" cy="12" r="5" fill="url(#rodMetal)" />
        <circle cx="441" cy="12" r="5" fill="url(#rodMetal)" />

        {/* Left Pleated Linen Curtain */}
        <g>
          <motion.path
            initial={false}
            animate={{
              d: `M10 15 L${leftEnd} 15 Q${leftEnd + 6} 215 ${leftEnd - curtainOpenness * 10} 418 Q${10 + panelWidth * 0.5} 423 10 418 Z`,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            fill="rgba(0,0,0,0.18)"
            transform="translate(4, 5)"
          />
          <motion.path
            initial={false}
            animate={{
              d: `M10 15 L${leftEnd} 15 Q${leftEnd + 4} 215 ${leftEnd - curtainOpenness * 9} 416 Q${10 + panelWidth * 0.5} 421 10 416 Z`,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            fill="url(#linenLeft)"
            stroke="#1C1917"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {[0.24, 0.5, 0.77].map((t, i) => (
            <motion.path
              key={i}
              initial={false}
              animate={{
                d: `M${10 + panelWidth * t} 17 Q${10 + panelWidth * t + 3} 215 ${10 + panelWidth * t - curtainOpenness * 5} 414`,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              fill="none"
              stroke={isNight ? 'rgba(0,0,0,0.34)' : 'rgba(62,50,36,0.2)'}
              strokeWidth="1.4"
            />
          ))}
        </g>

        {/* Right Pleated Linen Curtain */}
        <g>
          <motion.path
            initial={false}
            animate={{
              d: `M${rightStart} 15 L430 15 L430 418 Q${430 - panelWidth * 0.5} 423 ${rightStart + curtainOpenness * 10} 418 Q${rightStart - 6} 215 ${rightStart} 15 Z`,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            fill="rgba(0,0,0,0.18)"
            transform="translate(-4, 5)"
          />
          <motion.path
            initial={false}
            animate={{
              d: `M${rightStart} 15 L430 15 L430 416 Q${430 - panelWidth * 0.5} 421 ${rightStart + curtainOpenness * 9} 416 Q${rightStart - 4} 215 ${rightStart} 15 Z`,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            fill="url(#linenRight)"
            stroke="#1C1917"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {[0.24, 0.5, 0.77].map((t, i) => (
            <motion.path
              key={i}
              initial={false}
              animate={{
                d: `M${430 - panelWidth * t} 17 Q${430 - panelWidth * t - 3} 215 ${430 - panelWidth * t + curtainOpenness * 5} 414`,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              fill="none"
              stroke={isNight ? 'rgba(0,0,0,0.34)' : 'rgba(62,50,36,0.2)'}
              strokeWidth="1.4"
            />
          ))}
        </g>

        {/* Minimal rings sliding on rod */}
        {[0, 0.48, 0.92].map((t, i) => (
          <React.Fragment key={i}>
            <motion.circle
              initial={false}
              animate={{ cx: 14 + panelWidth * t * 0.92 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              cy={12}
              r={3}
              fill="none"
              stroke={isNight ? '#8B91A4' : '#6A6258'}
              strokeWidth="1.6"
            />
            <motion.circle
              initial={false}
              animate={{ cx: 426 - panelWidth * t * 0.92 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              cy={12}
              r={3}
              fill="none"
              stroke={isNight ? '#8B91A4' : '#6A6258'}
              strokeWidth="1.6"
            />
          </React.Fragment>
        ))}

      </svg>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="prop-label left-1/2 -translate-x-1/2 -top-7"
        >
          {isClosed ? 'Open Curtains' : 'Close Curtains'}
        </motion.div>
      )}
    </div>
  );
}
