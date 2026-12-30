import { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig, type FilmMotif } from '../../config/siteConfig';
import { EXTERNAL_LINKS } from '../../config/links';
import { usePortfolio } from '../../context/PortfolioContext';
import { useTheme } from '../../context/ThemeContext';

/**
 * Custom Criterion / Mondo-inspired minimalist graphic SVG artwork
 * for each of the 7 curated film posters.
 */
function CriterionPosterArt({ motif }: { motif: FilmMotif }) {
  switch (motif) {
    case 'pather-panchali':
      // Monochrome sweeping white kash grass, two children running toward distant dark train smoke
      return (
        <svg viewBox="0 0 60 88" className="w-full h-full">
          <rect width="60" height="88" fill="#E9E7E1" />
          {/* Sky wash */}
          <rect width="60" height="44" fill="#DCD9D1" />
          {/* Distant dark plume of train smoke */}
          <path
            d="M46 46 Q43 32 32 25 Q24 20 14 21 Q22 14 36 16 Q50 18 54 34 L52 46 Z"
            fill="#232220"
            opacity="0.88"
          />
          <rect x="44" y="42" width="16" height="4" fill="#1C1B19" />
          {/* Horizon line */}
          <rect x="0" y="45" width="60" height="43" fill="#292826" />
          {/* Sweeping white kash grass stalks */}
          <path
            d="M0 88 L0 56 Q16 50 30 62 T60 54 L60 88 Z"
            fill="#EFEDE7"
          />
          <g stroke="#292826" strokeWidth="0.7" opacity="0.55">
            <path d="M4 88 Q8 64 12 52" fill="none" />
            <path d="M12 88 Q16 62 21 50" fill="none" />
            <path d="M22 88 Q24 66 28 54" fill="none" />
            <path d="M40 88 Q44 64 49 52" fill="none" />
            <path d="M50 88 Q53 66 57 54" fill="none" />
          </g>
          {/* Two small running child silhouettes (Apu & Durga) */}
          <g fill="#121110">
            <circle cx="29" cy="48" r="1.9" />
            <path d="M28 50 L31 50 L32 58 L29.5 58 L28 63 L26.5 62 L27.5 57 Z" />
            <circle cx="36" cy="50" r="1.6" />
            <path d="M35 52 L37.5 52 L38 59 L35.5 62 L34.5 58 Z" />
          </g>
          <text
            x="30"
            y="81"
            textAnchor="middle"
            fill="#171614"
            fontSize="4.1"
            letterSpacing="0.9"
            fontFamily="Newsreader, serif"
          >
            PATHER PANCHALI
          </text>
        </svg>
      );

    case 'meghe-dhaka-tara':
      // High-contrast chiaroscuro diagonal shadow slashing across solitary silhouette & dark hills
      return (
        <svg viewBox="0 0 60 88" className="w-full h-full">
          <rect width="60" height="88" fill="#EAE6DC" />
          {/* Stark chiaroscuro diagonal shaft */}
          <polygon points="0,0 60,0 60,26 0,68" fill="#181715" />
          {/* Distant dark hills */}
          <path d="M0 62 Q18 46 36 56 T60 48 L60 88 L0 88 Z" fill="#2A2825" />
          {/* Diagonal beam of light piercing the dark */}
          <polygon points="0,42 60,0 60,12 0,58" fill="#F2EEE4" opacity="0.22" />
          {/* Stark solitary female silhouette (Neeta) */}
          <g fill="#F4F0E6">
            <circle cx="30" cy="48" r="2.7" />
            <path d="M26 52 Q30 50 34 52 L38 74 L22 74 Z" />
          </g>
          {/* Crisp slashing hairline accent */}
          <line x1="6" y1="62" x2="54" y2="16" stroke="#F4F0E6" strokeWidth="0.9" opacity="0.82" />
          <text
            x="30"
            y="82"
            textAnchor="middle"
            fill="#F4F0E6"
            fontSize="3.7"
            letterSpacing="0.7"
            fontFamily="Newsreader, serif"
          >
            MEGHE DHAKA TARA
          </text>
        </svg>
      );

    case 'se7en':
      // Moody rain-streaked slate/ochre noir frame with stark box silhouette
      return (
        <svg viewBox="0 0 60 88" className="w-full h-full">
          <rect width="60" height="88" fill="#272D2B" />
          {/* Muted ochre horizon glow */}
          <rect x="0" y="34" width="60" height="28" fill="#6D6344" opacity="0.52" />
          <rect x="0" y="56" width="60" height="32" fill="#151918" />
          {/* Diagonal rain streaks */}
          <g stroke="#B8C0B8" strokeWidth="0.45" opacity="0.34">
            <line x1="8" y1="4" x2="2" y2="30" />
            <line x1="20" y1="0" x2="12" y2="38" />
            <line x1="34" y1="6" x2="26" y2="44" />
            <line x1="48" y1="2" x2="39" y2="42" />
            <line x1="58" y1="12" x2="48" y2="54" />
            <line x1="16" y1="36" x2="8" y2="70" />
            <line x1="42" y1="30" x2="34" y2="66" />
          </g>
          {/* Stark shadowed cardboard box silhouette */}
          <rect x="20" y="49" width="20" height="14" fill="#121413" stroke="#9B8E64" strokeWidth="0.6" />
          <line x1="20" y1="53" x2="40" y2="53" stroke="#9B8E64" strokeWidth="0.5" opacity="0.7" />
          <line x1="30" y1="49" x2="30" y2="63" stroke="#9B8E64" strokeWidth="0.5" opacity="0.4" />
          {/* Minimalist title typography */}
          <text
            x="30"
            y="24"
            textAnchor="middle"
            fill="#C7B887"
            fontSize="12"
            letterSpacing="2.4"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="500"
          >
            SE7EN
          </text>
          <text
            x="30"
            y="81"
            textAnchor="middle"
            fill="#8D8873"
            fontSize="3.6"
            letterSpacing="1.6"
            fontFamily="JetBrains Mono, monospace"
          >
            FINCHER
          </text>
        </svg>
      );

    case 'the-godfather':
      // Matte jet black with fine white puppet strings descending to crisp serif lettering
      return (
        <svg viewBox="0 0 60 88" className="w-full h-full">
          <rect width="60" height="88" fill="#0E0E0E" />
          {/* Marionette cross-bar */}
          <line x1="16" y1="16" x2="44" y2="16" stroke="#F4F1EA" strokeWidth="1.6" />
          <line x1="30" y1="10" x2="30" y2="23" stroke="#F4F1EA" strokeWidth="1.4" />
          {/* Fine white descending puppet strings */}
          <g stroke="#EAE6DD" strokeWidth="0.55" opacity="0.88">
            <line x1="18" y1="16" x2="18" y2="52" />
            <line x1="25" y1="16" x2="25" y2="52" />
            <line x1="35" y1="16" x2="35" y2="52" />
            <line x1="42" y1="16" x2="42" y2="52" />
          </g>
          {/* Razor-sharp red rose dot accent */}
          <circle cx="30" cy="68" r="2.2" fill="#9E2A2B" />
          <text
            x="30"
            y="59"
            textAnchor="middle"
            fill="#F4F1EA"
            fontSize="6.1"
            letterSpacing="0.8"
            fontFamily="Newsreader, serif"
            fontWeight="600"
          >
            Godfather
          </text>
          <text
            x="30"
            y="50"
            textAnchor="middle"
            fill="#EAE6DD"
            fontSize="3.4"
            letterSpacing="1.6"
            fontFamily="Newsreader, serif"
          >
            THE
          </text>
        </svg>
      );

    case 'goodfellas':
      // Bold mid-century vertical red / black / alabaster split with sharp suited silhouettes
      return (
        <svg viewBox="0 0 60 88" className="w-full h-full">
          <rect x="0" y="0" width="20" height="88" fill="#141414" />
          <rect x="20" y="0" width="20" height="88" fill="#9F2422" />
          <rect x="40" y="0" width="20" height="88" fill="#EDE9DF" />
          {/* Three sharp minimalist suited silhouettes */}
          <g fill="#EDE9DF">
            <circle cx="10" cy="40" r="2.6" />
            <path d="M5 72 L6.5 45 L13.5 45 L15 72 Z" />
          </g>
          <g fill="#121212">
            <circle cx="30" cy="36" r="3" />
            <path d="M24 72 L26 42 L34 42 L36 72 Z" />
          </g>
          <g fill="#181818">
            <circle cx="50" cy="40" r="2.6" />
            <path d="M45 72 L46.5 45 L53.5 45 L55 72 Z" />
          </g>
          {/* Crisp lower typography band */}
          <rect x="0" y="72" width="60" height="16" fill="#141414" />
          <text
            x="30"
            y="82"
            textAnchor="middle"
            fill="#EDE9DF"
            fontSize="5.4"
            letterSpacing="1.1"
            fontFamily="DM Sans, sans-serif"
            fontWeight="700"
          >
            GOODFELLAS
          </text>
        </svg>
      );

    case 'dark-knight':
      // Charcoal fog pierced by solitary violet-tinted silhouette & understated crimson grin slash
      return (
        <svg viewBox="0 0 60 88" className="w-full h-full">
          <rect width="60" height="88" fill="#1B1D22" />
          {/* Subtle atmospheric fog */}
          <ellipse cx="30" cy="44" rx="34" ry="30" fill="#3B2E48" opacity="0.45" />
          <ellipse cx="30" cy="38" rx="18" ry="20" fill="#544462" opacity="0.28" />
          {/* Stark lone purple-tinted silhouette */}
          <path
            d="M16 88 L20 50 Q30 44 40 50 L44 88 Z"
            fill="#2E223A"
          />
          {/* Minimalist pale face shadow */}
          <ellipse cx="30" cy="36" rx="7.5" ry="9.5" fill="#CFCAC6" opacity="0.88" />
          {/* Subtle eyes */}
          <circle cx="27" cy="34.5" r="1.1" fill="#18151A" />
          <circle cx="33" cy="34.5" r="1.1" fill="#18151A" />
          {/* Understated razor-sharp crimson grin slash */}
          <path
            d="M21 39.5 Q30 45.5 39 39.5 Q30 42.5 21 39.5 Z"
            fill="#9E1E24"
          />
          <text
            x="30"
            y="81"
            textAnchor="middle"
            fill="#D4CED8"
            fontSize="3.7"
            letterSpacing="1.3"
            fontFamily="JetBrains Mono, monospace"
          >
            WHY SO SERIOUS
          </text>
        </svg>
      );

    case 'parasite':
      // Crisp architectural modernism: sunlit lawn, concrete line & black censor bars
      return (
        <svg viewBox="0 0 60 88" className="w-full h-full">
          <rect width="60" height="88" fill="#DCE4E2" />
          {/* Minimalist concrete house plane */}
          <rect x="0" y="18" width="60" height="28" fill="#B5B7B2" />
          <rect x="8" y="24" width="44" height="16" fill="#2B3230" />
          {/* Crisp geometric concrete beam */}
          <rect x="0" y="42" width="60" height="5" fill="#ECEAE3" />
          {/* Sunlit lawn */}
          <rect x="0" y="47" width="60" height="41" fill="#6F8F54" />
          {/* Subtle shadow plane */}
          <polygon points="0,47 60,47 40,88 0,88" fill="#4D6639" opacity="0.65" />
          {/* Minimalist black censor bars across the modernism */}
          <rect x="14" y="29" width="22" height="4.2" fill="#0B0B0B" />
          <rect x="26" y="56" width="20" height="4.2" fill="#0B0B0B" />
          <rect x="10" y="66" width="16" height="3.8" fill="#0B0B0B" />
          <text
            x="30"
            y="82"
            textAnchor="middle"
            fill="#F4F2EC"
            fontSize="4.9"
            letterSpacing="1.5"
            fontFamily="DM Sans, sans-serif"
            fontWeight="600"
          >
            PARASITE
          </text>
        </svg>
      );
  }
}

export function MoviePosterWall({ className }: { className?: string }) {
  const { postersMeta } = usePortfolio();
  const { isNight } = useTheme();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const posters = siteConfig.filmPosters.map((def) => {
    const backendPoster = def.slot ? postersMeta?.find((p) => p.slot === def.slot) : undefined;
    return {
      def,
      title: backendPoster?.title || def.title,
      imageUrl: backendPoster?.image_url || null,
    };
  });

  const topRow = posters.slice(0, 4);
  const bottomRow = posters.slice(4, 7);

  const renderPoster = ({
    def,
    title,
    imageUrl,
  }: (typeof posters)[number]) => {
    const isHovered = hoveredId === def.id;
    return (
      <motion.a
        key={def.id}
        href={EXTERNAL_LINKS.letterboxd}
        target="_blank"
        rel="noopener noreferrer"
        className="interactive-prop relative block w-[21.5%] aspect-[60/88] rounded-[2px] focus-visible:outline-none"
        data-hovered={isHovered}
        aria-label={`${title} (${def.director}) — open film diary on Letterboxd in a new tab`}
        onPointerEnter={() => setHoveredId(def.id)}
        onPointerLeave={() => setHoveredId(null)}
        whileHover={{ y: -4, scale: 1.04 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{
          zIndex: isHovered ? 30 : 1,
          boxShadow: isHovered
            ? '0 14px 26px rgba(0,0,0,0.42)'
            : isNight
              ? '0 8px 16px rgba(0,0,0,0.52)'
              : '0 6px 14px rgba(32, 24, 16, 0.22)',
        }}
      >
        {/* Minimalist gallery frame */}
        <div
          className="w-full h-full p-[2.5px] rounded-[2px] border-[1.5px] theme-transition"
          style={{
            backgroundColor: isNight ? '#21222C' : '#26211D',
            borderColor: isNight ? '#0B0D14' : '#181411',
          }}
        >
          {/* Thin archival mat */}
          <div
            className="relative w-full h-full p-[2px] overflow-hidden theme-transition"
            style={{ backgroundColor: isNight ? '#D4CBC0' : '#FAF8F3' }}
          >
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <CriterionPosterArt motif={def.motif} />
            )}

            {/* Subtle glass sheen */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: isHovered
                  ? 'linear-gradient(128deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.06) 35%, transparent 55%)'
                  : 'linear-gradient(128deg, rgba(255,255,255,0.12) 0%, transparent 44%)',
              }}
            />
          </div>
        </div>

        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="prop-label left-1/2 -translate-x-1/2 -bottom-10 flex flex-col items-center leading-tight"
          >
            <span className="font-serif italic font-semibold text-[11px]">{title}</span>
            <span className="text-[9.5px] opacity-80">
              {def.director} · Letterboxd ↗
            </span>
          </motion.div>
        )}
      </motion.a>
    );
  };

  return (
    <div className={`relative flex flex-col gap-[12px] ${className ?? ''}`}>
      {/* Salon Grid: 4 top row, 3 centered bottom row */}
      <div className="flex items-center justify-center gap-[10px]">
        {topRow.map(renderPoster)}
      </div>
      <div className="flex items-center justify-center gap-[10px]">
        {bottomRow.map(renderPoster)}
      </div>
    </div>
  );
}
