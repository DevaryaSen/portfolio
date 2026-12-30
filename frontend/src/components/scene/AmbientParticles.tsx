import { useMemo } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface Particle {
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

/**
 * Whisper-subtle dust motes floating inside the centered backlit window beam (Day)
 * or warm amber architect lamp cone (Night).
 */
export function AmbientParticles() {
  const { isNight, curtainOpenness } = useTheme();

  const windowMotes = useMemo<Particle[]>(
    () => [
      { x: 38, y: 22, size: 2.2, duration: 10, delay: 0 },
      { x: 46, y: 34, size: 1.7, duration: 12, delay: 1.5 },
      { x: 52, y: 26, size: 2.4, duration: 11, delay: 3.1 },
      { x: 58, y: 40, size: 1.9, duration: 13, delay: 0.9 },
      { x: 42, y: 46, size: 2.1, duration: 9.8, delay: 4.2 },
      { x: 55, y: 50, size: 1.8, duration: 11.4, delay: 2.3 },
    ],
    []
  );

  const lampMotes = useMemo<Particle[]>(
    () => [
      { x: 56, y: 48, size: 2.2, duration: 8.8, delay: 0 },
      { x: 60, y: 54, size: 1.8, duration: 10.5, delay: 1.7 },
      { x: 52, y: 56, size: 2.3, duration: 11.2, delay: 0.8 },
      { x: 58, y: 44, size: 1.6, duration: 9.4, delay: 3.0 },
    ],
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: isNight ? curtainOpenness * 0.25 : curtainOpenness * 0.72 }}
      >
        {windowMotes.map((p, idx) => (
          <span
            key={`win-${idx}`}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: isNight ? '#DCE7FF' : '#FFF9E2',
              boxShadow: isNight
                ? '0 0 6px rgba(186,212,255,0.6)'
                : '0 0 6px rgba(255,244,195,0.8)',
              animation: `floatDust ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: isNight ? 0.85 : 0 }}
      >
        {lampMotes.map((p, idx) => (
          <span
            key={`lamp-${idx}`}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: '#FDE68A',
              boxShadow: '0 0 7px rgba(251,191,36,0.8)',
              animation: `floatDust ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
