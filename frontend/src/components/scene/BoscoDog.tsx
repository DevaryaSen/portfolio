import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

type BoscoState =
  | 'sleeping'
  | 'waking'
  | 'stretching'
  | 'walking-away'
  | 'away-pause'
  | 'returning'
  | 'aligning'
  | 'settling'
  | 'closing-eyes';

/**
 * Memorial tribute to Bosco — a black English Cocker Spaniel with silky
 * feathered drooping ears, soft white chest hair, and a warm cognac collar
 * with a clearly legible `BOSCO` nameplate, resting peacefully in his
 * soft-blue cushioned bed beneath the Achievement Wall.
 *
 * All poses share ONE unified `viewBox="0 0 264 134"` coordinate anchor so
 * the wake -> stretch -> trot away -> decelerating return -> align -> sink &
 * crossfade settle -> close eyes -> sleep cycle plays with zero snaps or drift.
 */
export function BoscoDog({ className }: { className?: string }) {
  const { isNight } = useTheme();
  const [state, setState] = useState<BoscoState>('sleeping');
  const [hovered, setHovered] = useState(false);

  const timersRef = useRef<number[]>([]);
  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const handleWake = () => {
    // Guard strictly against spam/overlapping clicks during any active phase
    if (state !== 'sleeping') return;
    clearTimers();

    const schedule = (next: BoscoState, delayMs: number) => {
      timersRef.current.push(window.setTimeout(() => setState(next), delayMs));
    };

    setState('waking');
    schedule('stretching', 1150);
    schedule('walking-away', 2950);
    schedule('away-pause', 6150);
    schedule('returning', 7550);
    schedule('aligning', 11150);
    schedule('settling', 11850);
    schedule('closing-eyes', 13000);
    schedule('sleeping', 13450);
  };

  // Coat palette tuned for warm, soulful legibility in both Day AND Night lighting
  const coatBase = isNight ? '#12151E' : '#16181E';
  const coatSheen = isNight ? '#4A546E' : '#353A47';
  const coatWarmRim = isNight ? '#6E573D' : '#4E4740';
  const earHighlight = isNight ? '#576482' : '#3E4454';
  const chestWhite = isNight ? '#E2DDD3' : '#F6F4EE';
  const chestShadow = isNight ? '#BBB5A9' : '#DBD6CC';
  const collarLeather = '#B87B40';
  const collarDark = '#7E4F22';
  const tagGold = '#F0CB78';
  const bedOuter = isNight ? '#355070' : '#6187AC';
  const bedRim = isNight ? '#4D6D94' : '#7CA2C7';
  const bedCushion = isNight ? '#2B425D' : '#85A9CB';
  const bedCrease = isNight ? '#1E2E42' : '#4D6E8F';

  const showCurled =
    state === 'sleeping' ||
    state === 'waking' ||
    state === 'settling' ||
    state === 'closing-eyes';

  const showStanding =
    state === 'stretching' ||
    state === 'walking-away' ||
    state === 'returning' ||
    state === 'aligning' ||
    state === 'settling';

  const eyesOpen =
    state === 'waking' ||
    state === 'stretching' ||
    state === 'walking-away' ||
    state === 'returning' ||
    state === 'aligning' ||
    state === 'settling';

  const isWalking = state === 'walking-away' || state === 'returning';
  const isReturning = state === 'returning';
  const isAligning = state === 'aligning';
  const isSettling = state === 'settling';
  const isStretching = state === 'stretching';

  // Exact facing: right when leaving, left (matches sleeping head!) on return/align/settle
  const facingScaleX =
    state === 'returning' || state === 'aligning' || state === 'settling' ? -1 : 1;

  // Cushion subtly compresses as Bosco steps in and settles into sleep
  const cushionSquishY =
    state === 'aligning' ? 0.96 : state === 'settling' ? 0.93 : 1;

  return (
    <motion.button
      type="button"
      onClick={handleWake}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`interactive-prop relative bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none ${className ?? ''}`}
      data-hovered={hovered}
      aria-label="Bosco — the English Cocker Spaniel resting in his blue bed. Click to gently wake him."
      whileHover={{ scale: state === 'sleeping' ? 1.035 : 1 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox="0 0 264 134" className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="boscoBedShade" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor={bedCushion} />
            <stop offset="82%" stopColor={bedOuter} />
            <stop offset="100%" stopColor={bedCrease} />
          </radialGradient>
          <linearGradient id="boscoCoatGrad" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={coatSheen} />
            <stop offset="36%" stopColor={coatBase} />
            <stop offset="100%" stopColor="#0B0C10" />
          </linearGradient>
          <linearGradient id="boscoEarGrad" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={earHighlight} />
            <stop offset="48%" stopColor={coatBase} />
            <stop offset="100%" stopColor="#0B0C10" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow anchored cleanly on the walnut floor */}
        <ellipse cx="132" cy="119" rx="116" ry="12" fill="rgba(8, 6, 4, 0.42)" />

        {/* === Plush Soft-Blue Cushioned Dog Bed (with gentle weight squish) === */}
        <motion.g
          animate={{ scaleY: cushionSquishY }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '132px 118px' }}
        >
          <path
            d="M22 86 C20 56 54 38 132 38 C210 38 244 56 242 86 C240 112 204 122 132 122 C60 122 24 112 22 86 Z"
            fill={bedOuter}
            stroke="#151821"
            strokeWidth="2"
            className="theme-transition"
          />
          <path
            d="M32 76 C34 52 68 42 132 42 C196 42 230 52 232 76 C228 64 196 54 132 54 C68 54 36 64 32 76 Z"
            fill={bedRim}
            opacity="0.72"
            className="theme-transition"
          />
          <path
            d="M44 102 Q58 98 72 106 M190 106 Q206 98 220 102"
            fill="none"
            stroke={bedCrease}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M84 114 Q132 122 180 114 Q168 102 132 102 Q96 102 84 114 Z"
            fill={bedOuter}
            stroke={bedCrease}
            strokeWidth="1.2"
          />
          <ellipse
            cx="132"
            cy="84"
            rx="84"
            ry="27"
            fill="url(#boscoBedShade)"
            stroke={bedCrease}
            strokeWidth="1.5"
            className="theme-transition"
          />
          {/* Gentle cushion hollow visible when Bosco is away */}
          <motion.ellipse
            cx="132"
            cy="85"
            rx="48"
            ry="12"
            fill={bedCrease}
            animate={{ opacity: showCurled ? 0 : 0.28 }}
            transition={{ duration: 0.4 }}
          />
        </motion.g>

        {/* === LAYER 1: Curled Sleeping Pose (exact bed anchor, smooth crossfade on settle!) === */}
        <motion.g
          initial={false}
          animate={{
            opacity:
              state === 'sleeping' || state === 'waking' || state === 'closing-eyes'
                ? 1
                : state === 'settling'
                  ? 1
                  : 0,
            y: state === 'settling' ? 0 : showCurled ? 0 : -4,
            scaleY: state === 'settling' ? 1 : showCurled ? 1 : 0.94,
          }}
          transition={{
            opacity: {
              duration: state === 'settling' ? 0.55 : 0.38,
              delay: state === 'settling' ? 0.32 : 0,
              ease: [0.22, 1, 0.36, 1],
            },
            y: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
            scaleY: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
          style={{
            transformOrigin: '132px 92px',
            pointerEvents: 'none',
          }}
        >
          {/* Whisper-faint minimalist `z` drift only while peacefully asleep */}
          {state === 'sleeping' && (
            <g fill={isNight ? '#DCE4F5' : '#4E463B'} fontFamily="Newsreader, serif" fontStyle="italic">
              <text x="86" y="36" fontSize="11.5" style={{ animation: 'boscoZzz 4.4s ease-in-out 0s infinite' }}>
                z
              </text>
              <text x="97" y="25" fontSize="9" style={{ animation: 'boscoZzz 4.4s ease-in-out 2s infinite' }}>
                z
              </text>
            </g>
          )}

          {/* Soft contact shadow beneath curled body */}
          <ellipse cx="132" cy="96" rx="64" ry="14" fill="rgba(8, 12, 22, 0.38)" />

          {/* Curled feathered tail */}
          <path
            d="M180 76 C198 78 202 92 184 97 C174 99 170 94 174 88 Z"
            fill="url(#boscoCoatGrad)"
            stroke={coatWarmRim}
            strokeWidth="1.2"
          />

          {/* Calm rhythmic chest rise-and-fall breathing */}
          <motion.g
            animate={
              state === 'sleeping'
                ? { scaleY: [1, 1.042, 1], scaleX: [1, 1.01, 1] }
                : { scaleY: 1, scaleX: 1 }
            }
            transition={
              state === 'sleeping'
                ? { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.45 }
            }
            style={{ transformOrigin: '140px 92px' }}
          >
            <path
              d="M90 76 C96 48 136 42 168 50 C192 56 198 78 184 92 C164 102 114 104 92 92 Z"
              fill="url(#boscoCoatGrad)"
              stroke={coatSheen}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M114 55 Q144 48 172 58"
              fill="none"
              stroke={coatWarmRim}
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M126 60 Q148 56 168 62"
              fill="none"
              stroke={earHighlight}
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </motion.g>

          {/* Distinct Soft White Chest Hair Patch */}
          <path
            d="M89 74 C98 72 118 74 124 88 C118 96 98 97 88 90 C84 85 84 78 89 74 Z"
            fill={chestWhite}
            stroke={chestShadow}
            strokeWidth="1"
          />
          <path
            d="M104 82 L106 89 M111 81 L114 88 M97 83 L98 89"
            stroke={chestShadow}
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          {/* Tucked feathered front paws */}
          <path
            d="M66 92 C66 86 84 86 90 92 C92 97 78 100 68 97 Z"
            fill="url(#boscoCoatGrad)"
            stroke={coatSheen}
            strokeWidth="1.1"
          />
          <path
            d="M84 95 C86 89 108 89 112 95 C112 100 94 102 84 98 Z"
            fill="url(#boscoCoatGrad)"
            stroke={coatSheen}
            strokeWidth="1.1"
          />

          {/* Cognac Leather Collar + Clearly Legible `BOSCO` Brass Tag */}
          <path
            d="M80 68 Q99 78 118 69 L120 76 Q100 86 78 75 Z"
            fill={collarLeather}
            stroke={collarDark}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <rect x="84" y="78" width="33" height="12" rx="4" fill={tagGold} stroke="#5C3F14" strokeWidth="1.1" />
          <circle cx="100.5" cy="77.5" r="1.4" fill="#E8BF63" stroke="#5C3F14" strokeWidth="0.6" />
          <text
            x="100.5"
            y="86.6"
            textAnchor="middle"
            fill="#2B1C08"
            fontSize="6.7"
            fontWeight="700"
            letterSpacing="0.7"
            fontFamily="DM Sans, sans-serif"
          >
            BOSCO
          </text>

          {/* English Cocker Spaniel Head (lifts on wake, lowers serenely on settle!) */}
          <motion.g
            animate={{
              y: state === 'waking' ? -6 : state === 'settling' ? -3 : 0,
              rotate: state === 'waking' ? -6 : 0,
            }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '96px 64px' }}
          >
            {/* Back silky drooping ear */}
            <path
              d="M104 44 C118 46 122 68 116 84 C112 90 104 88 102 78 C100 66 100 54 104 44 Z"
              fill="url(#boscoEarGrad)"
              stroke={coatSheen}
              strokeWidth="1.2"
            />
            {/* Refined skull & gently sloping Cocker muzzle */}
            <path
              d="M72 48 C76 34 98 32 108 42 C114 49 112 62 104 68 C94 74 74 74 60 72 C51 70 49 62 54 57 C60 54 66 53 72 48 Z"
              fill="url(#boscoCoatGrad)"
              stroke={coatSheen}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M78 40 Q92 34 104 43" fill="none" stroke={coatWarmRim} strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            <path d="M54 59 Q64 56 72 52" fill="none" stroke={earHighlight} strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
            <ellipse cx="52.5" cy="61" rx="4.4" ry="3.4" fill="#090A0D" stroke={coatSheen} strokeWidth="0.8" />
            <ellipse cx="51.2" cy="59.8" rx="1.4" ry="0.9" fill="rgba(255,255,255,0.45)" />

            {/* Peaceful closed eyes OR soft open amber eyes during waking/settling */}
            {eyesOpen ? (
              <g>
                <circle cx="76" cy="53" r="3.2" fill="#3B2514" stroke={coatSheen} strokeWidth="0.7" />
                <circle cx="75.2" cy="52" r="1.1" fill="#FFFFFF" />
                <path d="M72 46 Q76 43.5 81 46" fill="none" stroke={earHighlight} strokeWidth="1.3" strokeLinecap="round" />
              </g>
            ) : (
              <path
                d="M71 54 Q76 58 81 53.5"
                fill="none"
                stroke={isNight ? '#AEB8CC' : '#7E8699'}
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            )}

            {/* Signature front long wavy feathered drooping ear */}
            <motion.path
              animate={{ rotate: state === 'waking' ? -5 : 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '92px 44px' }}
              d="M86 44 C96 42 103 52 101 66 C100 76 102 86 96 92 C90 96 81 92 80 83 C78 74 80 66 78 58 C77 50 80 46 86 44 Z"
              fill="url(#boscoEarGrad)"
              stroke={coatSheen}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M86 52 Q91 66 86 80 M93 50 Q96 68 92 85"
              fill="none"
              stroke={earHighlight}
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.72"
            />
          </motion.g>
        </motion.g>

        {/* === LAYER 2: Unified Standing / Stretching / Trotting / Aligning / Lowering Pose === */}
        {/* Exact same viewBox center (132, 82) — ZERO anchor jump or snap! */}
        <motion.g
          initial={false}
          animate={{
            x:
              state === 'walking-away'
                ? 235
                : state === 'returning'
                  ? 0
                  : state === 'away-pause'
                    ? 235
                    : 0,
            y: isSettling ? 16 : isAligning ? 2 : 0,
            scaleX: facingScaleX,
            scaleY: isSettling ? 0.78 : 1,
            opacity:
              state === 'walking-away'
                ? 0
                : isSettling
                  ? 0
                  : showStanding
                    ? 1
                    : 0,
          }}
          transition={{
            x: isReturning
              ? { duration: 3.6, ease: [0.22, 1, 0.36, 1] } // smooth easeOutCubic deceleration into the bed!
              : state === 'walking-away'
                ? { duration: 3.2, ease: [0.32, 0, 0.67, 1] }
                : { duration: 0 },
            y: { duration: isSettling ? 1.05 : 0.45, ease: [0.22, 1, 0.36, 1] },
            scaleY: { duration: isSettling ? 1.05 : 0.45, ease: [0.22, 1, 0.36, 1] },
            scaleX: { duration: 0 },
            opacity:
              state === 'walking-away'
                ? { duration: 0.9, delay: 2.25, ease: 'easeIn' }
                : isSettling
                  ? { duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
          }}
          style={{
            transformOrigin: '132px 86px',
            pointerEvents: 'none',
          }}
        >
          {/* Body drawn cleanly centered on x=132, paws at y=98..104 inside the blue cushion */}
          <motion.g
            animate={
              state === 'walking-away'
                ? { y: [0, -3.2, 0, -2.8, 0] }
                : isReturning
                  ? { y: [0, -3, 0, -2, 0, -0.8, 0] }
                  : { y: 0 }
            }
            transition={
              state === 'walking-away'
                ? { duration: 0.56, repeat: Infinity, ease: 'easeInOut' }
                : isReturning
                  ? { duration: 3.6, ease: 'easeOut' }
                  : { duration: 0.4 }
            }
          >
            {/* Feathered tail — smoothly damps wag as Bosco arrives and settles */}
            <motion.path
              animate={
                state === 'walking-away'
                  ? { rotate: [-14, 16, -14] }
                  : isReturning
                    ? { rotate: [-14, 14, -10, 8, -4, 2, 0] }
                    : isStretching
                      ? { rotate: [-8, 10, -8] }
                      : { rotate: 0 }
              }
              transition={
                state === 'walking-away' || isStretching
                  ? { duration: 0.46, repeat: Infinity, ease: 'easeInOut' }
                  : isReturning
                    ? { duration: 3.6, ease: 'easeOut' }
                    : { duration: 0.6 }
              }
              style={{ transformOrigin: '86px 59px' }}
              d="M86 59 Q66 44 58 40 Q68 56 82 64 Z"
              fill={coatBase}
              stroke={coatSheen}
              strokeWidth="1.1"
            />

            {/* Far Back Leg */}
            <motion.g
              animate={
                state === 'walking-away'
                  ? { rotate: [-22, 22, -22] }
                  : isReturning
                    ? { rotate: [-22, 20, -14, 10, -4, 0] }
                    : { rotate: 0 }
              }
              transition={
                state === 'walking-away'
                  ? { duration: 0.56, repeat: Infinity, ease: 'easeInOut' }
                  : isReturning
                    ? { duration: 3.6, ease: 'easeOut' }
                    : { duration: 0.55 }
              }
              style={{ transformOrigin: '96px 68px' }}
            >
              <path
                d="M96 66 L91 88 L90 100 L99 100"
                fill="none"
                stroke="#0D0F14"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Far Front Leg */}
            <motion.g
              animate={
                isStretching
                  ? { rotate: 42 }
                  : state === 'walking-away'
                    ? { rotate: [22, -20, 22] }
                    : isReturning
                      ? { rotate: [20, -18, 12, -8, 3, 0] }
                      : isSettling
                        ? { rotate: 34 }
                        : { rotate: 0 }
              }
              transition={
                state === 'walking-away'
                  ? { duration: 0.56, repeat: Infinity, ease: 'easeInOut' }
                  : isReturning
                    ? { duration: 3.6, ease: 'easeOut' }
                    : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
              }
              style={{ transformOrigin: '154px 66px' }}
            >
              <path
                d="M154 64 L158 87 L159 100 L168 100"
                fill="none"
                stroke="#0D0F14"
                strokeWidth="9.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Articulated English Cocker Spaniel Torso */}
            <motion.g
              animate={{
                rotate: isStretching ? 13 : isSettling ? 4 : 0,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '96px 60px' }}
            >
              <path
                d="M84 58 C98 43 138 41 162 50 C172 54 174 70 160 80 C138 89 102 87 88 76 Z"
                fill={coatBase}
                stroke={coatSheen}
                strokeWidth="1.3"
              />
              <path
                d="M98 50 Q130 43 158 52"
                fill="none"
                stroke={coatWarmRim}
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.72"
              />
              {/* Soft feathered belly fringe */}
              <path
                d="M104 79 Q120 88 134 83 Q146 87 158 79"
                fill="none"
                stroke={earHighlight}
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Distinct White Chest Hair Patch */}
              <path
                d="M151 51 C167 53 172 68 164 81 C153 84 146 77 148 62 Z"
                fill={chestWhite}
                stroke={chestShadow}
                strokeWidth="0.9"
              />

              {/* Near Back Leg */}
              <motion.g
                animate={
                  state === 'walking-away'
                    ? { rotate: [22, -22, 22] }
                    : isReturning
                      ? { rotate: [22, -20, 14, -10, 4, 0] }
                      : isSettling
                        ? { rotate: -18 }
                        : { rotate: -4 }
                }
                transition={
                  state === 'walking-away'
                    ? { duration: 0.56, repeat: Infinity, ease: 'easeInOut' }
                    : isReturning
                      ? { duration: 3.6, ease: 'easeOut' }
                      : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
                }
                style={{ transformOrigin: '100px 70px' }}
              >
                <path
                  d="M100 68 L93 88 L93 100 L104 100"
                  fill="none"
                  stroke={coatBase}
                  strokeWidth="10.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M100 68 L93 88 L93 100" fill="none" stroke={coatSheen} strokeWidth="1.2" strokeLinecap="round" />
              </motion.g>

              {/* Near Front Leg */}
              <motion.g
                animate={
                  isStretching
                    ? { rotate: -48 }
                    : state === 'walking-away'
                      ? { rotate: [-22, 20, -22] }
                      : isReturning
                        ? { rotate: [-20, 18, -12, 8, -3, 0] }
                        : isSettling
                          ? { rotate: -40 }
                          : { rotate: 0 }
                }
                transition={
                  state === 'walking-away'
                    ? { duration: 0.56, repeat: Infinity, ease: 'easeInOut' }
                    : isReturning
                      ? { duration: 3.6, ease: 'easeOut' }
                      : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
                }
                style={{ transformOrigin: '150px 66px' }}
              >
                <path
                  d="M150 66 L152 87 L154 100 L164 100"
                  fill="none"
                  stroke={coatBase}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M150 66 L152 87 L154 100" fill="none" stroke={coatSheen} strokeWidth="1.2" strokeLinecap="round" />
              </motion.g>

              {/* Cognac Leather Collar + Legible `BOSCO` Tag */}
              <path
                d="M152 46 Q164 52 172 42 L174 49 Q164 60 150 52 Z"
                fill={collarLeather}
                stroke={collarDark}
                strokeWidth="1.2"
              />
              <rect x="155" y="55" width="22" height="9" rx="3" fill={tagGold} stroke="#5C3F14" strokeWidth="0.9" />
              <text
                x="166"
                y="61.6"
                textAnchor="middle"
                fill="#2B1C08"
                fontSize="4.9"
                fontWeight="700"
                letterSpacing="0.5"
                fontFamily="DM Sans, sans-serif"
                transform={facingScaleX === -1 ? 'translate(332, 0) scale(-1, 1)' : undefined}
              >
                BOSCO
              </text>

              {/* Noble English Cocker Head + Gently Swaying Feathered Ears */}
              <motion.g
                animate={{
                  rotate: isStretching ? -12 : isSettling ? 12 : isWalking ? [-2.5, 2.5, -2.5] : 0,
                  y: isSettling ? 8 : 0,
                }}
                transition={
                  isWalking
                    ? { duration: 0.56, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
                }
                style={{ transformOrigin: '166px 46px' }}
              >
                <path
                  d="M156 32 C164 17 184 19 192 32 C199 36 206 38 207 45 C207 51 199 55 186 55 C172 55 156 47 156 32 Z"
                  fill={coatBase}
                  stroke={coatSheen}
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path d="M164 25 Q176 19 186 28" fill="none" stroke={coatWarmRim} strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
                <ellipse cx="206" cy="42" rx="3.6" ry="2.6" fill="#090A0D" stroke={coatSheen} strokeWidth="0.7" />
                <circle cx="185" cy="35" r="2.6" fill="#3B2514" stroke={coatSheen} strokeWidth="0.6" />
                <circle cx="184.4" cy="34.3" r="0.9" fill="#FFFFFF" />
                <motion.path
                  animate={
                    state === 'walking-away'
                      ? { rotate: [-9, 9, -9] }
                      : isReturning
                        ? { rotate: [-8, 7, -4, 2, 0] }
                        : { rotate: 0 }
                  }
                  transition={
                    state === 'walking-away'
                      ? { duration: 0.56, repeat: Infinity, ease: 'easeInOut' }
                      : isReturning
                        ? { duration: 3.6, ease: 'easeOut' }
                        : { duration: 0.6 }
                  }
                  style={{ transformOrigin: '172px 30px' }}
                  d="M172 30 C162 30 158 42 160 55 C161 63 162 72 169 74 C177 74 179 62 179 49 C179 38 177 30 172 30 Z"
                  fill={coatBase}
                  stroke={earHighlight}
                  strokeWidth="1.2"
                />
                <path d="M170 38 Q166 52 170 67" fill="none" stroke={earHighlight} strokeWidth="1" strokeLinecap="round" opacity="0.72" />
              </motion.g>
            </motion.g>
          </motion.g>
        </motion.g>
      </svg>

      {hovered && state === 'sleeping' && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="prop-label left-1/2 -translate-x-1/2 -top-6 font-serif text-[12px]"
        >
          Bosco
        </motion.div>
      )}
    </motion.button>
  );
}
