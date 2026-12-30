import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clapperboard, Disc3, GraduationCap } from 'lucide-react';
import { aboutData } from '../data/aboutData';
import { useTheme } from '../context/ThemeContext';
import { BackToDeskButton } from '../components/ui/BackToDeskButton';
import { ContactLogo, SkillLogo } from '../components/ui/BrandLogos';

/**
 * Custom square stick-figure portrait for `/about`:
 * - Minimalist stick figure with moderately receded hairline standing casually.
 * - Left arm raised in a gentle idle "Hi" wave.
 * - Right arm pointing clearly downward toward the contact row directly below.
 * - Crisp speech bubble anchored cleanly in the upper portion of the frame.
 */
function AboutPortraitSquare() {
  const { isNight } = useTheme();
  const stroke = isNight ? '#F2ECE0' : '#1B1815';
  const fillHead = isNight ? '#1D2436' : '#FAF8F3';
  const hair = isNight ? '#0F121B' : '#1D1916';
  const hoodie = isNight ? '#2B3242' : '#2C2F35';

  return (
    <div
      className="relative w-full aspect-square rounded-2xl border overflow-hidden flex flex-col justify-between p-5 sm:p-6 theme-transition"
      style={{
        backgroundColor: isNight ? '#161C2B' : '#F4F1E9',
        borderColor: 'var(--border-strong)',
      }}
    >
      {/* Crisp Minimalist Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[88%] mx-auto"
      >
        <div
          className="px-4 py-2.5 rounded-2xl border-[1.5px] font-serif text-[14.5px] sm:text-[15.5px] leading-[1.42] text-center shadow-sm theme-transition"
          style={{
            backgroundColor: isNight ? '#F6F1E6' : '#FFFFFF',
            color: '#191511',
            borderColor: isNight ? 'rgba(246, 241, 230, 0.3)' : '#1D1915',
          }}
        >
          “{aboutData.portraitQuote}”
        </div>
        {/* Clean bubble tail pointing down toward character head */}
        <svg
          width="14"
          height="10"
          viewBox="0 0 14 10"
          className="mx-auto block -mt-[1px]"
          aria-hidden="true"
        >
          <path
            d="M1 0 L7 9 L13 0 Z"
            fill={isNight ? '#F6F1E6' : '#FFFFFF'}
            stroke={isNight ? 'rgba(246, 241, 230, 0.3)' : '#1D1915'}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="0" y="-1" width="14" height="2.4" fill={isNight ? '#F6F1E6' : '#FFFFFF'} />
        </svg>
      </motion.div>

      {/* Standing Stick Figure — Waving Left Hand + Pointing Down Right Hand */}
      <svg
        viewBox="0 0 240 210"
        className="relative z-0 w-full flex-1 mt-1 overflow-visible"
        aria-label="Illustration of Devarya Sen waving hi and pointing down to the contact buttons"
      >
        {/* Soft subtle ground shadow */}
        <ellipse
          cx="120"
          cy="196"
          rx="42"
          ry="5.5"
          fill={isNight ? 'rgba(0,0,0,0.45)' : 'rgba(28, 22, 16, 0.12)'}
        />

        {/* Legs standing casually */}
        <line x1="112" y1="138" x2="104" y2="192" stroke={stroke} strokeWidth="4.6" strokeLinecap="round" />
        <line x1="128" y1="138" x2="136" y2="192" stroke={stroke} strokeWidth="4.6" strokeLinecap="round" />
        {/* Minimalist shoes */}
        <line x1="94" y1="193" x2="106" y2="193" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
        <line x1="134" y1="193" x2="146" y2="193" stroke={stroke} strokeWidth="5" strokeLinecap="round" />

        {/* Minimalist Hoodie Torso */}
        <path
          d="M102 82 Q120 74 138 82 L141 136 Q120 144 99 136 Z"
          fill={hoodie}
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Headphones resting around neck */}
        <path d="M108 78 Q120 89 132 78" fill="none" stroke={isNight ? '#D6D0C4' : '#1B1815'} strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="111" cy="83" rx="3.4" ry="4.8" transform="rotate(-18 111 83)" fill={isNight ? '#3B4254' : '#1B1815'} />
        <ellipse cx="129" cy="83" rx="3.4" ry="4.8" transform="rotate(18 129 83)" fill={isNight ? '#3B4254' : '#1B1815'} />

        {/* LEFT ARM — Raised in a relaxed idle "Hi" wave */}
        <motion.path
          animate={{
            d: [
              'M103 87 L74 68 L62 34',
              'M103 87 L72 64 L72 28',
              'M103 87 L74 68 L58 34',
              'M103 87 L72 64 L70 29',
            ],
          }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          fill="none"
          stroke={stroke}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* RIGHT ARM — Clearly pointing DOWNWARD straight at the contact row below */}
        <motion.g
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M137 87 L166 122 L166 172"
            fill="none"
            stroke={stroke}
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Minimal pointing hand + downward indicator chevron */}
          <path
            d="M160 166 L166 179 L172 166"
            fill="none"
            stroke={stroke}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Subtle second small pointing cue near bottom center-right */}
        <motion.path
          animate={{ y: [0, 4, 0], opacity: [0.35, 0.78, 0.35] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          d="M161 189 L166 194 L171 189"
          fill="none"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Head with moderately receded hairline */}
        <line x1="120" y1="76" x2="120" y2="66" stroke={stroke} strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="120" cy="44" r="22" fill={fillHead} stroke={stroke} strokeWidth="3.2" />

        {/* Moderately receded hairline silhouette */}
        <path
          d="M99 41 C98 25 110 20 120 22 C115 27 112 33 110 40 C106 40 102 40 99 41 Z"
          fill={hair}
        />
        <path
          d="M108 24 C116 18 131 19 138 26 C132 25 126 26 121 30 C116 27 112 25 108 24 Z"
          fill={hair}
        />
        {/* Warm wry eyes & smile */}
        <circle cx="113.5" cy="44" r="2" fill={stroke} />
        <circle cx="126.5" cy="44" r="2" fill={stroke} />
        <path d="M113 54 Q120 59.5 127 53" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Standalone, zero-API editorial `/about` page (decoupled into `src/data/aboutData.ts`).
 * Asymmetric 2-column Swiss editorial layout honoring active Day / Night theme.
 */
export function AboutPage() {
  const [hoveredContact, setHoveredContact] = useState<string | null>(null);

  return (
    <div
      className="min-h-screen theme-transition pb-20"
      style={{
        backgroundColor: 'var(--wall-mid)',
        color: 'var(--ink-primary)',
      }}
    >
      <BackToDeskButton />

      <motion.main
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14"
      >
        {/* Crisp asymmetrical 2-column grid (~58% Left / ~42% Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[58fr_42fr] gap-10 lg:gap-12 items-start">
          {/* ==================== LEFT COLUMN ==================== */}
          <div className="space-y-10 min-w-0">
            {/* A. ABOUT ME */}
            <section
              className="p-7 sm:p-9 rounded-2xl border space-y-5 theme-transition"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] opacity-55 m-0">
                {aboutData.heading}
              </p>

              <div className="space-y-2.5">
                <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.025em] leading-[1.06] m-0">
                  Devarya Sen
                </h1>
                {/* Subtle Availability Signal */}
                <div className="inline-flex items-center gap-2 font-mono text-[11px] leading-snug tracking-[0.01em]" style={{ color: 'var(--ink-secondary)' }}>
                  <span
                    className="w-2 h-2 rounded-full shrink-0 bg-[#10B981]/85 shadow-[0_0_0_3px_rgba(16,185,129,0.16)]"
                    aria-hidden="true"
                  />
                  <span>{aboutData.availability}</span>
                </div>
              </div>

              <div
                className="space-y-4 text-[15px] leading-[1.82]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {aboutData.paragraphs.map((text, idx) => (
                  <p key={idx} className="m-0">
                    {idx === 0 ? (
                      <>
                        I&apos;m <strong style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>Devarya Sen</strong>
                        {text.replace(/^I'm Devarya Sen/, '')}
                      </>
                    ) : (
                      text
                    )}
                  </p>
                ))}
              </div>
            </section>

            {/* CURRENTLY FOCUSED ON — Crisp hairline rows, zero heavy cards */}
            <section className="space-y-4 px-1">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] opacity-55 m-0">
                CURRENTLY FOCUSED ON
              </p>
              <div
                className="border-t divide-y"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {aboutData.focusItems.map((item) => (
                  <div
                    key={item.title}
                    className="py-4 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-1.5 sm:gap-5 items-baseline"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <h2 className="font-serif text-[17.5px] font-medium leading-snug m-0">
                      {item.title}
                    </h2>
                    <p
                      className="text-[13.5px] leading-[1.68] m-0"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* B. SKILLS & STACK (with crisp brand logos) */}
            <section className="space-y-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] opacity-55 m-0">
                SKILLS &amp; STACK
              </p>

              <div className="space-y-5">
                {aboutData.skillGroups.map((group) => (
                  <div key={group.category} className="space-y-2.5">
                    <h2
                      className="text-[12px] font-mono font-medium m-0 tracking-[0.04em]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {group.category}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <motion.div
                          key={skill.key}
                          whileHover={{ scale: 1.035, y: -1 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-[13px] font-medium theme-transition select-none"
                          style={{
                            backgroundColor: 'var(--surface-card)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-primary)',
                          }}
                        >
                          <SkillLogo name={skill.key} className="w-4 h-4 shrink-0" />
                          <span>{skill.label}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ==================== RIGHT COLUMN ==================== */}
          <div className="space-y-8 min-w-0">
            {/* A. Square Stick Figure Portrait Box */}
            <div className="space-y-4">
              <AboutPortraitSquare />

              {/* B. Contact Row directly underneath where the stick figure points */}
              <div
                className="grid grid-cols-4 gap-2.5"
                role="list"
                aria-label="Contact links"
              >
                {aboutData.contacts.map((contact) => {
                  const isHovered = hoveredContact === contact.id;
                  return (
                    <motion.a
                      key={contact.id}
                      href={contact.href}
                      target={contact.external ? '_blank' : undefined}
                      rel={contact.external ? 'noopener noreferrer' : undefined}
                      onPointerEnter={() => setHoveredContact(contact.id)}
                      onPointerLeave={() => setHoveredContact(null)}
                      whileHover={{ scale: 1.045, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl border no-underline theme-transition"
                      style={{
                        backgroundColor: 'var(--surface-card)',
                        borderColor: isHovered ? 'var(--border-strong)' : 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                      aria-label={`${contact.label} — ${contact.tooltip}`}
                    >
                      <ContactLogo id={contact.id} className="w-5 h-5" />
                      <span className="font-mono text-[10px] tracking-[0.02em] opacity-75">
                        {contact.label}
                      </span>

                      {isHovered && contact.id === 'gmail' && (
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="prop-label left-1/2 -translate-x-1/2 -bottom-8 text-[10px] font-mono"
                        >
                          {contact.tooltip}
                        </motion.span>
                      )}
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* C. EDUCATION */}
            <section
              className="p-6 rounded-2xl border space-y-4 theme-transition"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.24em] opacity-55">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>EDUCATION</span>
              </div>

              <div className="relative pl-5 space-y-5">
                <div
                  className="absolute left-[5px] top-1.5 bottom-1.5 w-[1px]"
                  style={{ backgroundColor: 'var(--border-strong)' }}
                  aria-hidden="true"
                />
                {aboutData.education.map((edu, idx) => (
                  <div key={edu.institution} className="relative">
                    <span
                      className="absolute -left-[20px] top-1.5 w-[9px] h-[9px] rounded-full border-[1.5px]"
                      style={{
                        backgroundColor: idx === 0 ? 'var(--accent-primary)' : 'var(--surface-card)',
                        borderColor: 'var(--accent-primary)',
                      }}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-[17px] font-medium leading-snug m-0">
                      {edu.institution}
                    </h3>
                    <p className="text-[13px] m-0 mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                      {edu.credential}
                    </p>
                    <p className="font-mono text-[11px] m-0 mt-1 opacity-60">
                      {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* D. OFF THE CLOCK */}
            <section
              className="p-6 rounded-2xl border space-y-4 theme-transition"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] opacity-55 m-0">
                OFF THE CLOCK
              </p>

              <ul className="space-y-3.5 list-none p-0 m-0">
                {aboutData.hobbies.map((hobby) => {
                  const Icon =
                    hobby.label === 'Books'
                      ? BookOpen
                      : hobby.label === 'Movies'
                        ? Clapperboard
                        : Disc3;
                  return (
                    <li key={hobby.label} className="flex items-start gap-3">
                      <Icon
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: 'var(--accent-primary)' }}
                        strokeWidth={1.7}
                      />
                      <div className="min-w-0">
                        <div className="font-serif text-[16px] font-medium leading-tight">
                          {hobby.label}
                        </div>
                        <p
                          className="text-[13px] leading-relaxed m-0 mt-0.5"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {hobby.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
