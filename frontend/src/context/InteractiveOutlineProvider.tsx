import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export type CharacterPhase = 'entering' | 'greeting' | 'settling' | 'typing';
export type LaptopFolderId = 'projects' | 'certifications' | 'experience' | 'skills' | null;

const HERO_GREETED_KEY = 'hero_greeted';

function wasAlreadyGreeted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(HERO_GREETED_KEY) === '1';
  } catch {
    return false;
  }
}

function markHeroGreeted(): void {
  try {
    window.sessionStorage.setItem(HERO_GREETED_KEY, '1');
  } catch {
    // ignore restricted storage contexts
  }
}

interface InteractiveOutlineContextValue {
  phase: CharacterPhase;
  showSpeechBubble: boolean;
  hasCompletedIntro: boolean;
  markIntroSkipped: () => void;
  laptopOpen: boolean;
  initialLaptopFolder: LaptopFolderId;
  openLaptopTo: (folder?: LaptopFolderId) => void;
  closeLaptop: () => void;
}

const InteractiveOutlineContext = createContext<InteractiveOutlineContextValue | null>(null);

export function InteractiveOutlineProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const skipIntro = reducedMotion || wasAlreadyGreeted();

  const [phase, setPhase] = useState<CharacterPhase>(() => (skipIntro ? 'typing' : 'entering'));
  const [showSpeechBubble, setShowSpeechBubble] = useState(false);
  const [hasCompletedIntro, setHasCompletedIntro] = useState(skipIntro);
  const [laptopOpen, setLaptopOpen] = useState(false);
  const [initialLaptopFolder, setInitialLaptopFolder] = useState<LaptopFolderId>(null);

  const markIntroSkipped = useCallback(() => {
    markHeroGreeted();
    setShowSpeechBubble(false);
    setPhase('typing');
    setHasCompletedIntro(true);
  }, []);

  const openLaptopTo = useCallback((folder: LaptopFolderId = null) => {
    setInitialLaptopFolder(folder);
    setLaptopOpen(true);
  }, []);

  const closeLaptop = useCallback(() => {
    setLaptopOpen(false);
    setInitialLaptopFolder(null);
  }, []);

  useEffect(() => {
    if (hasCompletedIntro) return;
    if (reducedMotion || wasAlreadyGreeted()) {
      markHeroGreeted();
      setPhase('typing');
      setShowSpeechBubble(false);
      setHasCompletedIntro(true);
      return;
    }

    // Play wave + brief "Hi." greeting ONCE per session
    const tGreet = window.setTimeout(() => {
      setPhase('greeting');
      setShowSpeechBubble(true);
      markHeroGreeted();
    }, 340);

    const tSettle = window.setTimeout(() => {
      setShowSpeechBubble(false);
      setPhase('settling');
    }, 2200);

    const tType = window.setTimeout(() => {
      setPhase('typing');
      setHasCompletedIntro(true);
    }, 2650);

    return () => {
      window.clearTimeout(tGreet);
      window.clearTimeout(tSettle);
      window.clearTimeout(tType);
    };
  }, [hasCompletedIntro, reducedMotion]);

  return (
    <InteractiveOutlineContext.Provider
      value={{
        phase,
        showSpeechBubble,
        hasCompletedIntro,
        markIntroSkipped,
        laptopOpen,
        initialLaptopFolder,
        openLaptopTo,
        closeLaptop,
      }}
    >
      {children}
    </InteractiveOutlineContext.Provider>
  );
}

export function useInteractiveOutline(): InteractiveOutlineContextValue {
  const ctx = useContext(InteractiveOutlineContext);
  if (!ctx) throw new Error('useInteractiveOutline must be used inside InteractiveOutlineProvider');
  return ctx;
}
