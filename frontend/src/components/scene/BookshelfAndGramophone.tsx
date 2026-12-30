import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { siteConfig, type BookSpineItem } from '../../config/siteConfig';
import { EXTERNAL_LINKS } from '../../config/links';
import { useTheme } from '../../context/ThemeContext';

interface PlacedBook {
  book: BookSpineItem;
  x: number;
  y: number;
  w: number;
  h: number;
  shelfBottom: number;
}

interface HoveredTooltipState {
  book: BookSpineItem;
  x: number;
  y: number;
}

/**
 * Pure SVG painter's-algorithm bookshelf:
 * 1. Shelf shadow, wood frame, cavities, planks & cornice paint FIRST.
 * 2. Every book `<g>` paints STRICTLY AFTER the shelf frame.
 * 3. Inside each book `<g>`, `<text>` spine label paints strictly LAST.
 * 4. Hover tooltip renders via `createPortal(..., document.body)` with
 *    `position: fixed; z-index: 9999` so it can NEVER render behind the
 *    shelf, adjacent books, desk, or any parent stacking context.
 */
function layoutShelfRow(
  books: BookSpineItem[],
  startX: number,
  shelfBottom: number,
  gap: number
): PlacedBook[] {
  const placed: PlacedBook[] = [];
  let cursorX = startX;
  for (const book of books) {
    placed.push({
      book,
      x: cursorX,
      y: shelfBottom - book.height,
      w: book.width,
      h: book.height,
      shelfBottom,
    });
    cursorX += book.width + gap;
  }
  return placed;
}

function SvgBook({
  item,
  isHovered,
  onEnter,
  onLeave,
}: {
  item: PlacedBook;
  isHovered: boolean;
  onEnter: (el: Element) => void;
  onLeave: () => void;
}) {
  const { book, x, y, w, h, shelfBottom } = item;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const bandMargin = Math.max(7, Math.round(h * 0.12));

  return (
    <motion.g
      className="cursor-pointer focus-visible:outline-none"
      role="button"
      tabIndex={0}
      aria-label={`${book.title} by ${book.author}`}
      onPointerEnter={(e) => onEnter(e.currentTarget)}
      onPointerLeave={onLeave}
      onFocus={(e) => onEnter(e.currentTarget)}
      onBlur={onLeave}
      animate={{
        y: isHovered ? -9 : 0,
        rotate: isHovered ? 0 : book.tilt ?? 0,
      }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: `${cx}px ${shelfBottom}px` }}
    >
      {isHovered && (
        <rect
          x={x + 2}
          y={y + 4}
          width={w}
          height={h}
          rx={2}
          fill="rgba(0, 0, 0, 0.42)"
        />
      )}

      {/* 1. Spine body */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        fill={book.color}
        stroke="#15100C"
        strokeWidth="1.4"
      />

      {/* 2. Subtle left highlight & right rounded shadow */}
      <rect
        x={x + 1.4}
        y={y + 1.4}
        width={3}
        height={h - 2.8}
        fill="rgba(255,255,255,0.1)"
      />
      <rect
        x={x + w - 4.2}
        y={y + 1.4}
        width={2.8}
        height={h - 2.8}
        fill="rgba(0,0,0,0.22)"
      />

      {/* 3. Thin top & bottom decorative bands (>=12% margin from spine edges) */}
      <rect
        x={x + 3.5}
        y={y + 5.5}
        width={w - 7}
        height={2}
        rx={0.5}
        fill={book.accent}
        opacity="0.82"
      />
      <rect
        x={x + 3.5}
        y={y + h - 7.5}
        width={w - 7}
        height={2}
        rx={0.5}
        fill={book.accent}
        opacity="0.82"
      />

      {/* 4. Crisp spine label rendered STRICTLY LAST inside <g> */}
      <text
        x={cx}
        y={cy}
        transform={`rotate(-90 ${cx} ${cy})`}
        textAnchor="middle"
        dominantBaseline="central"
        fill={book.textColor}
        fontFamily={book.category === 'engineering' ? 'JetBrains Mono, monospace' : 'DM Sans, sans-serif'}
        fontSize={Math.min(8.2, Math.max(6.8, (h - bandMargin * 2) / Math.max(book.spineLabel.length * 0.72, 5.5)))}
        fontWeight="600"
        letterSpacing="0.8"
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {book.spineLabel}
      </text>
    </motion.g>
  );
}

export function BookshelfAndGramophone({ className }: { className?: string }) {
  const { isNight } = useTheme();
  const [tooltip, setTooltip] = useState<HoveredTooltipState | null>(null);
  const [playing, setPlaying] = useState(false);
  const [gramHovered, setGramHovered] = useState(false);
  const [blogHovered, setBlogHovered] = useState(false);

  const isSpinning = playing || gramHovered;

  // Dismiss fixed portal tooltip cleanly on scroll or resize
  useEffect(() => {
    if (!tooltip) return;
    const clear = () => setTooltip(null);
    window.addEventListener('scroll', clear, true);
    window.addEventListener('resize', clear);
    return () => {
      window.removeEventListener('scroll', clear, true);
      window.removeEventListener('resize', clear);
    };
  }, [tooltip]);

  const showTooltipFor = (book: BookSpineItem, el: Element) => {
    const rect = el.getBoundingClientRect();
    const rawX = rect.left + rect.width / 2;
    const clampedX = Math.max(115, Math.min(window.innerWidth - 115, rawX));
    setTooltip({
      book,
      x: clampedX,
      y: Math.max(48, rect.top - 10),
    });
  };

  const clearTooltipFor = (bookId: string) => {
    setTooltip((curr) => (curr?.book.id === bookId ? null : curr));
  };

  const topBooks = useMemo(() => {
    const gap = 6;
    const totalW =
      siteConfig.booksTopShelf.reduce((acc, b) => acc + b.width, 0) +
      gap * (siteConfig.booksTopShelf.length - 1);
    return layoutShelfRow(siteConfig.booksTopShelf, 168 - totalW / 2, 102, gap);
  }, []);

  const bottomBooks = useMemo(() => {
    const gap = 6;
    const totalW =
      siteConfig.booksBottomShelf.reduce((acc, b) => acc + b.width, 0) +
      gap * (siteConfig.booksBottomShelf.length - 1);
    return layoutShelfRow(siteConfig.booksBottomShelf, 168 - totalW / 2, 206, gap);
  }, []);

  const allBooks = [...topBooks, ...bottomBooks];
  const activeBookId = tooltip?.book.id ?? null;
  const restingBooks = allBooks.filter((item) => item.book.id !== activeBookId);
  const activeBook = allBooks.find((item) => item.book.id === activeBookId);

  return (
    <div className={`relative select-none ${className ?? ''}`}>
      {/* === Top of Bookshelf: Gramophone (left) + Standing BLOG Prop (right) === */}
      <motion.div
        className="interactive-prop absolute left-[16px] -top-[104px] w-[104px] h-[104px] z-20"
        data-hovered={gramHovered || playing}
        role="button"
        tabIndex={0}
        aria-label={playing ? 'Pause gramophone record' : 'Play gramophone record'}
        aria-pressed={playing}
        onPointerEnter={() => setGramHovered(true)}
        onPointerLeave={() => setGramHovered(false)}
        onClick={() => setPlaying((p) => !p)}
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setPlaying((p) => !p);
          }
        }}
      >
        <svg viewBox="0 0 112 112" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="minBrassHorn" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#F3DA94" />
              <stop offset="45%" stopColor="#C89844" />
              <stop offset="100%" stopColor="#7C581E" />
            </linearGradient>
            <linearGradient id="minGramWood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isNight ? '#3B2C22' : '#6F4F37'} />
              <stop offset="100%" stopColor={isNight ? '#221812' : '#463020'} />
            </linearGradient>
          </defs>

          <ellipse cx="56" cy="106" rx="41" ry="4.5" fill="rgba(12, 8, 4, 0.34)" />

          {isSpinning && (
            <g>
              {['♪', '♫'].map((glyph, idx) => (
                <text
                  key={idx}
                  x={26 + idx * 16}
                  y={30 - idx * 6}
                  fill={isNight ? '#FDE68A' : '#3C2F23'}
                  fontSize="13"
                  fontWeight="500"
                  style={{
                    animation: `noteFloat ${2.5 + idx * 0.5}s ease-out ${idx * 0.7}s infinite`,
                  }}
                >
                  {glyph}
                </text>
              ))}
            </g>
          )}

          <path
            d="M70 82 C73 66 74 50 58 38 C46 30 37 14 25 10 C18 26 16 42 26 49 C39 56 54 51 64 68 L70 82 Z"
            fill="url(#minBrassHorn)"
            stroke="#1C150F"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <ellipse
            cx="25"
            cy="29.5"
            rx="10"
            ry="20"
            transform="rotate(14 25 29.5)"
            fill="#5C3F15"
            stroke="#1C150F"
            strokeWidth="1.8"
          />

          <g transform="translate(49, 82)">
            <g
              style={{
                transformOrigin: '0px 0px',
                animation: isSpinning ? 'vinylSpin 2.5s linear infinite' : 'none',
              }}
            >
              <ellipse cx="0" cy="0" rx="27" ry="5.8" fill="#141417" stroke="#2D2B33" strokeWidth="1" />
              <ellipse cx="0" cy="0" rx="20" ry="4" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" />
              <ellipse cx="0" cy="0" rx="8" ry="1.8" fill="#B55C3E" />
              <circle cx="0" cy="0" r="1.2" fill="#F2EADF" />
            </g>
          </g>

          <motion.g
            initial={false}
            animate={{ rotate: isSpinning ? 12 : -6 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '76px 77px' }}
          >
            <circle cx="76" cy="77" r="3.4" fill="url(#minBrassHorn)" stroke="#1C150F" strokeWidth="1.4" />
            <line x1="76" y1="77" x2="52" y2="81" stroke="#D5AA57" strokeWidth="2.1" strokeLinecap="round" />
          </motion.g>

          <rect
            x="16"
            y="85"
            width="78"
            height="19"
            rx="2"
            fill="url(#minGramWood)"
            stroke="#1C150F"
            strokeWidth="1.8"
          />
          <rect x="13" y="101" width="84" height="6" rx="1.5" fill={isNight ? '#1A130E' : '#332216'} stroke="#1C150F" strokeWidth="1.6" />
          <path d="M94 94 L102 94 L102 87 L107 87" fill="none" stroke="#C59843" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {(gramHovered || playing) && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="prop-label left-1/2 -translate-x-1/2 -top-7"
          >
            {playing ? 'Spinning · Pause' : 'Drop Needle ♪'}
          </motion.div>
        )}
      </motion.div>

      {/* Standing Minimalist `BLOG` Prop (opens hardcoded Medium URL in new tab) */}
      <motion.a
        href={EXTERNAL_LINKS.medium}
        target="_blank"
        rel="noopener noreferrer"
        className="interactive-prop absolute right-[20px] -top-[68px] w-[86px] h-[64px] flex flex-col justify-end no-underline focus-visible:outline-none z-20"
        data-hovered={blogHovered}
        aria-label="Blog — Read essays on Medium in a new tab"
        onPointerEnter={() => setBlogHovered(true)}
        onPointerLeave={() => setBlogHovered(false)}
        whileHover={{ scale: 1.045, y: -2 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="relative w-full h-[58px] rounded-[4px] border-[1.7px] flex flex-col items-center justify-center gap-[3px] shadow-md theme-transition"
          style={{
            backgroundColor: isNight ? '#EAE2D2' : '#FCFBF7',
            borderColor: '#19140F',
            color: '#19140F',
          }}
        >
          <span
            className="absolute left-0 top-0 bottom-0 w-[6px] rounded-l-[2px]"
            style={{ backgroundColor: isNight ? '#8C4E32' : '#2E2A26' }}
            aria-hidden="true"
          />
          <span className="font-mono text-[12.5px] font-semibold tracking-[0.2em] pl-[4px]">
            BLOG
          </span>
          <span className="w-[34px] h-[1px] bg-current opacity-25 ml-[4px]" aria-hidden="true" />
          <span className="font-serif italic text-[8.5px] opacity-65 pl-[4px]">
            essays
          </span>
        </div>

        {blogHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="prop-label left-1/2 -translate-x-1/2 -top-8"
          >
            Read on Medium ↗
          </motion.div>
        )}
      </motion.a>

      {/* === Pure SVG Bookshelf (strict painter's order; NO tooltip inside SVG!) === */}
      <div
        className="relative w-full h-full z-10"
        onPointerLeave={() => setTooltip(null)}
      >
        <svg
          viewBox="0 0 336 224"
          className="w-full h-full overflow-visible"
          role="group"
          aria-label="Bookshelf"
        >
          <defs>
            <linearGradient id="shelfWoodBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isNight ? '#2C221A' : '#6A4C36'} />
              <stop offset="100%" stopColor={isNight ? '#1D1611' : '#4B3424'} />
            </linearGradient>
            <linearGradient id="shelfWoodEdge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isNight ? '#3B2D22' : '#7E5B42'} />
              <stop offset="100%" stopColor={isNight ? '#221912' : '#533A27'} />
            </linearGradient>
            <linearGradient id="shelfCavityShade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isNight ? '#0C0907' : '#21160E'} />
              <stop offset="100%" stopColor={isNight ? '#15100C' : '#322216'} />
            </linearGradient>
          </defs>

          {/* 1. Ground contact shadow */}
          <ellipse cx="168" cy="222" rx="164" ry="8" fill="rgba(8, 6, 4, 0.38)" />

          {/* 2. Wooden shelf outer frame */}
          <rect
            x="4"
            y="4"
            width="328"
            height="214"
            rx="3"
            fill="url(#shelfWoodBody)"
            stroke="#18120C"
            strokeWidth="2.2"
          />

          {/* 3. Top & Bottom recessed cavities */}
          <rect
            x="14"
            y="14"
            width="308"
            height="90"
            rx="1.5"
            fill="url(#shelfCavityShade)"
            stroke="#140F0A"
            strokeWidth="1.5"
          />
          <rect
            x="14"
            y="118"
            width="308"
            height="90"
            rx="1.5"
            fill="url(#shelfCavityShade)"
            stroke="#140F0A"
            strokeWidth="1.5"
          />

          {/* 4. Overhanging top cornice, middle shelf plank & base plinth */}
          <rect
            x="0"
            y="0"
            width="336"
            height="10"
            rx="2"
            fill="url(#shelfWoodEdge)"
            stroke="#18120C"
            strokeWidth="2"
          />
          <rect
            x="10"
            y="104"
            width="316"
            height="12"
            rx="1"
            fill="url(#shelfWoodEdge)"
            stroke="#18120C"
            strokeWidth="1.8"
          />
          <rect
            x="2"
            y="208"
            width="332"
            height="10"
            rx="1.5"
            fill="url(#shelfWoodEdge)"
            stroke="#18120C"
            strokeWidth="1.8"
          />

          {/* 5. Books rendered strictly AFTER all shelf wood layers */}
          <g>
            {restingBooks.map((item) => (
              <SvgBook
                key={item.book.id}
                item={item}
                isHovered={false}
                onEnter={(el) => showTooltipFor(item.book, el)}
                onLeave={() => clearTooltipFor(item.book.id)}
              />
            ))}
          </g>

          {/* 6. Active hovered book rendered strictly LAST */}
          {activeBook && (
            <g>
              <SvgBook
                key={activeBook.book.id}
                item={activeBook}
                isHovered
                onEnter={(el) => showTooltipFor(activeBook.book, el)}
                onLeave={() => clearTooltipFor(activeBook.book.id)}
              />
            </g>
          )}
        </svg>
      </div>

      {/* Top-level React Portal HTML tooltip — escapes SVG & every parent z-index/transform context */}
      {tooltip &&
        typeof document !== 'undefined' &&
        createPortal(
          <motion.div
            key={tooltip.book.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none flex flex-col items-center leading-snug text-center rounded-xl px-3 py-1.5 shadow-xl border backdrop-blur-md"
            style={{
              position: 'fixed',
              left: `${tooltip.x}px`,
              top: `${tooltip.y}px`,
              transform: 'translate(-50%, -100%)',
              zIndex: 9999,
              backgroundColor: 'var(--tooltip-bg)',
              color: 'var(--tooltip-ink)',
              borderColor: 'var(--tooltip-border)',
              maxWidth: '240px',
            }}
          >
            <span className="font-serif italic font-semibold text-[12px] whitespace-nowrap">
              {tooltip.book.title}
            </span>
            <span className="font-sans text-[10px] opacity-80 whitespace-nowrap">
              {tooltip.book.author}
              {tooltip.book.quip ? ` · ${tooltip.book.quip}` : ''}
            </span>
          </motion.div>,
          document.body
        )}
    </div>
  );
}
