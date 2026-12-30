import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'day' | 'night';

interface ThemeContextValue {
  theme: ThemeMode;
  isNight: boolean;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  /** 0 = curtains fully closed, 1 = curtains fully open */
  curtainOpenness: number;
  setCurtainOpenness: (value: number) => void;
  toggleCurtain: () => void;
  lampBounceTick: number;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'devarya-study-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'day';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'day' || saved === 'night') return saved;
  } catch {
    // ignore storage errors
  }
  const hour = new Date().getHours();
  return hour >= 19 || hour < 6 ? 'night' : 'day';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [curtainOpenness, setCurtainOpennessState] = useState<number>(1);
  const [lampBounceTick, setLampBounceTick] = useState<number>(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    setLampBounceTick((t) => t + 1);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'day' ? 'night' : 'day'));
    setLampBounceTick((t) => t + 1);
  }, []);

  const setCurtainOpenness = useCallback((value: number) => {
    setCurtainOpennessState(Math.max(0, Math.min(1, value)));
  }, []);

  const toggleCurtain = useCallback(() => {
    setCurtainOpennessState((prev) => (prev > 0.4 ? 0 : 1));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isNight: theme === 'night',
        toggleTheme,
        setTheme,
        curtainOpenness,
        setCurtainOpenness,
        toggleCurtain,
        lampBounceTick,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
