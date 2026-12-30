import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';
import { useTheme } from '../../context/ThemeContext';
import { useInteractiveOutline } from '../../context/InteractiveOutlineProvider';
import { usePortfolio } from '../../context/PortfolioContext';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import { CenterWindowAndCurtains } from './CenterWindowAndCurtains';
import { MoviePosterWall } from './MoviePosterWall';
import { BookshelfAndGramophone } from './BookshelfAndGramophone';
import { DeskLamp } from './DeskLamp';
import { StickFigureCharacter } from './StickFigureCharacter';
import { LaptopProp } from './LaptopProp';
import { CoffeeMug } from './CoffeeMug';
import { DeskCalendar } from './DeskCalendar';
import { AchievementWall } from './AchievementWall';
import { BoscoDog } from './BoscoDog';
import { AmbientParticles } from './AmbientParticles';
import { HamburgerDrawer } from './HamburgerDrawer';

export function StudyRoomDiorama() {
  const navigate = useNavigate();
  const { isNight, curtainOpenness } = useTheme();
  const { openLaptopTo, laptopOpen } = useInteractiveOutline();
  const { heroMeta } = usePortfolio();
  const parallax = useMouseParallax();
  const scrollRef = useRef<HTMLElement | null>(null);

  const displayName = heroMeta?.name || siteConfig.name;
  const displayOneLiner = heroMeta?.one_liner || siteConfig.oneLiner;

  // Screen-agnostic mobile centering: start narrow viewports focused directly on the character & desk
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (el.scrollWidth > el.clientWidth) {
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    }
  }, []);

  const curtainDim = isNight
    ? (1 - curtainOpenness) * 0.14
    : (1 - curtainOpenness) * 0.28;

  // Restrained Swiss parallax (2–6px differential across layers)
  const px = (depth: number) =>
    `translate3d(${(parallax.x * depth).toFixed(2)}px, ${(parallax.y * depth * 0.55).toFixed(2)}px, 0)`;

  return (
    <motion.section
      ref={scrollRef}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        scale: laptopOpen ? 1.07 : 1,
        filter: laptopOpen ? 'blur(3px)' : 'blur(0px)',
      }}
      transition={{ duration: laptopOpen ? 0.42 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full h-[100dvh] min-h-[580px] overflow-x-auto overflow-y-hidden flex items-center justify-center select-none"
      aria-label="Interactive Developer Study Room"
    >
      {/* Seamless full-bleed matte room backdrop */}
      <div
        className="pointer-events-none fixed inset-0 theme-transition"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(180deg, var(--wall-top) 0%, var(--wall-mid) 56%, var(--wall-bottom) 66%)',
        }}
      >
        {/* Whisper-subtle crown vignette */}
        <div
          className="absolute top-0 inset-x-0 h-[12vh]"
          style={{ background: 'linear-gradient(180deg, var(--wall-vignette) 0%, transparent 100%)' }}
        />
        {/* Clean minimalist baseboard / wainscot */}
        <div
          className="absolute left-0 right-0 theme-transition"
          style={{
            top: '59%',
            height: '8%',
            background: 'linear-gradient(180deg, var(--wainscot-top) 0%, var(--wainscot-bottom) 100%)',
            borderTop: '2.5px solid var(--wainscot-trim)',
          }}
        />
        {/* Quiet walnut floor plane */}
        <div
          className="absolute left-0 right-0 bottom-0 theme-transition"
          style={{
            top: '67%',
            background: 'linear-gradient(180deg, var(--floor-top) 0%, var(--floor-bottom) 100%)',
            borderTop: '4px solid var(--wood-edge)',
          }}
        >
          <div
            className="w-full h-full opacity-45"
            style={{
              backgroundImage:
                'repeating-linear-gradient(180deg, transparent 0px, transparent 30px, var(--floor-plank) 30px, var(--floor-plank) 31.5px)',
            }}
          />
        </div>
      </div>

      {/* Subtle cinematic vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-10 theme-transition"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, transparent 48%, var(--wall-vignette) 100%)',
        }}
      />

      {/* === Main 1440×900 Minimalist Diorama Stage === */}
      <div
        className="relative shrink-0 z-20"
        style={{
          width: 'min(100vw, calc(100dvh * 1.6))',
          minWidth: '940px',
          height: 'min(100dvh, calc(100vw / 1.6))',
          minHeight: '587px',
          maxWidth: '1440px',
          maxHeight: '900px',
        }}
      >
        {/* === LAYER 1: CENTER WINDOW (Hero Backlight Focal Frame) === */}
        <div
          className="absolute inset-0 pointer-events-none will-change-transform z-10"
          style={{ transform: px(2) }}
        >
          <div
            className="pointer-events-auto absolute"
            style={{ left: '34.7%', top: '7.2%', width: '30.6%', height: '48%' }}
          >
            <CenterWindowAndCurtains className="w-full h-full" />
          </div>
        </div>

        {/* === LAYER 2: Backlit Volumetric Window Beams fanning behind character === */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform z-10"
          style={{ transform: px(3) }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 1440 900" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="centerSunBeam" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#FFFBEF" stopOpacity="0.44" />
                <stop offset="52%" stopColor="#FFE9A8" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#FFE49E" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="centerMoonBeam" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#C4D7FF" stopOpacity="0.24" />
                <stop offset="58%" stopColor="#86A7EF" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#6D8EE0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon
              points="534,90 906,90 1120,760 320,760"
              fill={isNight ? 'url(#centerMoonBeam)' : 'url(#centerSunBeam)'}
              style={{
                opacity: curtainOpenness * (isNight ? 0.85 : 0.92),
                transformOrigin: '720px 90px',
                transform: `scaleX(${0.12 + curtainOpenness * 0.88})`,
                transition: 'opacity 520ms ease, transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </svg>
          <AmbientParticles />
        </div>

        {/* === LAYER 3: Left Wall (7 Criterion Posters + Bookshelf & Gramophone) & Right Wall (Achievement Wall) === */}
        <div
          className="absolute inset-0 pointer-events-none will-change-transform z-20"
          style={{ transform: px(3.4) }}
        >
          {/* Left Upper: 7 Curated Minimalist Film Posters (4 + 3 salon grid) */}
          <div
            className="pointer-events-auto absolute"
            style={{ left: '4.0%', top: '8.0%', width: '24.8%' }}
          >
            <MoviePosterWall className="w-full" />
          </div>

          {/* Left Lower: Minimalist Bookshelf (Kant, Voltaire, Dostoevsky, Kafka, Camus, Marcus + DDIA/CLRS/GEB) & Gramophone */}
          <div
            className="pointer-events-auto absolute"
            style={{ left: '4.2%', top: '49.4%', width: '23.4%', height: '24.8%' }}
          >
            <BookshelfAndGramophone className="w-full h-full" />
          </div>

          {/* Right Wall: Minimalist Physical Achievement Gallery */}
          <div
            className="pointer-events-auto absolute"
            style={{ left: '71.8%', top: '8.6%', width: '24.4%', height: '42%' }}
          >
            <AchievementWall
              className="w-full h-full"
              onClick={() => navigate('/achievements')}
            />
          </div>

          {/* Right Floor under Achievement Wall: Bosco — English Cocker Spaniel Tribute */}
          <div
            className="pointer-events-auto absolute z-30"
            style={{ left: '74.2%', top: '61.5%', width: '19.4%', height: '15.8%' }}
          >
            <BoscoDog className="w-full h-full" />
          </div>
        </div>

        {/* === LAYER 4: Character & Chair (centered silhouette backlit by the window) === */}
        <div
          className="absolute inset-0 pointer-events-none will-change-transform z-20"
          style={{ transform: px(4.6) }}
        >
          {/* Hitbox strictly covers chair + torso + head (ends left of Laptop hitbox to avoid cross-clicks) */}
          <div
            className="pointer-events-auto absolute"
            style={{ left: '41.4%', top: '39.6%', width: '10.6%', height: '32.8%' }}
          >
            <StickFigureCharacter
              className="w-full h-full"
              onClick={() => navigate('/about')}
            />
          </div>
        </div>

        {/* === LAYER 5: Minimalist Desk, Naturally Oriented Laptop, Lamp, Coffee Mug, Live Calendar === */}
        <div
          className="absolute inset-0 pointer-events-none will-change-transform z-30"
          style={{ transform: px(6) }}
        >
          {/* Warm Amber Desk Lamp Cone (Night Mode) */}
          <svg
            viewBox="0 0 1440 900"
            className="pointer-events-none absolute inset-0 w-full h-full theme-transition"
            style={{ opacity: isNight ? 1 : 0 }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="minLampCone" x1="0.7" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.54" />
                <stop offset="38%" stopColor="#F59E0B" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#B45309" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="minDeskPool" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.34" />
                <stop offset="56%" stopColor="#D97706" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#92400E" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Exact rim endpoints of rotate(+34 52 34) lamp shade in stage space: (891,389) → (941,422) */}
            <polygon points="891,389 941,422 815,695 435,660" fill="url(#minLampCone)" />
            <ellipse cx="670" cy="524" rx="236" ry="52" fill="url(#minDeskPool)" />
          </svg>

          {/* Ultra-clean Architectural Solid-Wood Desk */}
          <div
            className="absolute pointer-events-none"
            style={{ left: '29.8%', top: '56.6%', width: '40.4%', height: '18.2%' }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 582 164" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="minDeskTop" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isNight ? '#463529' : '#967252'} />
                  <stop offset="100%" stopColor={isNight ? '#2F231B' : '#705137'} />
                </linearGradient>
                <linearGradient id="minDeskEdge" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isNight ? '#291F18' : '#573D28'} />
                  <stop offset="100%" stopColor={isNight ? '#1B1410' : '#3C291B'} />
                </linearGradient>
              </defs>

              <ellipse cx="291" cy="158" rx="276" ry="11" fill="rgba(10, 8, 6, 0.36)" />

              {/* Slim architectural tapered legs */}
              <path
                d="M28 28 L44 28 L34 156 L21 156 Z"
                fill="url(#minDeskEdge)"
                stroke="#15100C"
                strokeWidth="1.9"
              />
              <path
                d="M538 28 L554 28 L561 156 L548 156 Z"
                fill="url(#minDeskEdge)"
                stroke="#15100C"
                strokeWidth="1.9"
              />

              {/* Clean slim front slab apron (Swiss restraint — zero fussy drawer knobs) */}
              <rect
                x="10"
                y="12"
                width="562"
                height="20"
                rx="1.5"
                fill="url(#minDeskEdge)"
                stroke="#15100C"
                strokeWidth="2"
              />
              {/* Beveled tabletop plane */}
              <path
                d="M14 2 L568 2 L576 13 L6 13 Z"
                fill="url(#minDeskTop)"
                stroke="#15100C"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <line x1="24" y1="6.5" x2="558" y2="6.5" stroke="rgba(255,238,210,0.18)" strokeWidth="1.2" />
            </svg>
          </div>

          {/* Live Swiss-Typography Flip Calendar */}
          <div
            className="pointer-events-auto absolute"
            style={{ left: '31.8%', top: '49.8%', width: '4.9%', height: '7.5%' }}
          >
            <DeskCalendar className="w-full h-full" />
          </div>

          {/* Matte Ceramic Coffee Mug */}
          <div
            className="pointer-events-auto absolute"
            style={{ left: '38.4%', top: '49.5%', width: '4.05%', height: '8.0%' }}
          >
            <CoffeeMug className="w-full h-full" />
          </div>

          {/* Naturally Oriented Laptop — positioned snugly within natural typing reach, isolated z-30 hitbox */}
          <div
            className="pointer-events-auto absolute z-30"
            style={{ left: '48.2%', top: '47.4%', width: '10.3%', height: '10.2%' }}
          >
            <LaptopProp
              className="w-full h-full"
              onClick={() => openLaptopTo(null)}
            />
          </div>

          {/* Minimalist Architect Lamp (Day / Night Toggle) */}
          <div
            className="pointer-events-auto absolute"
            style={{ left: '61.1%', top: '38.6%', width: '8.9%', height: '19.1%' }}
          >
            <DeskLamp className="w-full h-full" />
          </div>
        </div>

        {/* Real-time ambient dimming when curtains are pulled closed */}
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-500"
          aria-hidden="true"
          style={{
            backgroundColor: isNight ? '#05070F' : '#261E14',
            opacity: curtainDim,
          }}
        />

        {/* === LAYER 6: Under-Desk Signature Identity Anchor === */}
        <div
          className="pointer-events-none absolute inset-x-0 z-40 flex flex-col items-center text-center px-6 will-change-transform"
          style={{ top: '77.2%', transform: px(1.5) }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="m-0 font-serif font-normal tracking-[-0.025em] leading-[1.04] theme-transition"
            style={{
              fontSize: 'clamp(2.15rem, 4vw, 3.6rem)',
              color: 'var(--name-color)',
              textShadow: 'var(--name-shadow)',
            }}
          >
            {displayName}
          </motion.h1>
          {displayOneLiner && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1.5 mb-0 font-sans font-normal tracking-[0.005em] max-w-[560px] text-balance leading-relaxed theme-transition"
              style={{
                fontSize: 'clamp(0.84rem, 1.02vw, 0.98rem)',
                color: 'var(--oneliner-color)',
                textShadow: '0 1px 10px rgba(0,0,0,0.42)',
              }}
            >
              {displayOneLiner}
            </motion.p>
          )}
        </div>
      </div>

      {/* Mobile horizontal pan cue */}
      <div
        className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 px-3 py-1 rounded-full text-[10.5px] font-mono backdrop-blur-md border pointer-events-none opacity-80"
        style={{
          backgroundColor: isNight ? 'rgba(16,20,30,0.75)' : 'rgba(250,248,243,0.8)',
          color: 'var(--ink-secondary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        ← Pan room · Tap objects →
      </div>

      {/* Pure Hamburger Menu Icon (`≡`) + ? + Day/Night */}
      <HamburgerDrawer />
    </motion.section>
  );
}
