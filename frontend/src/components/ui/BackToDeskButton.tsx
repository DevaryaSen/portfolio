import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useInteractiveOutline } from '../../context/InteractiveOutlineProvider';
import { HamburgerDrawer } from '../scene/HamburgerDrawer';

export function BackToDeskButton() {
  const { isNight } = useTheme();
  const { markIntroSkipped } = useInteractiveOutline();

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full backdrop-blur-md border-b theme-transition no-print"
        style={{
          backgroundColor: isNight ? 'rgba(20, 25, 38, 0.84)' : 'rgba(245, 242, 235, 0.86)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between pr-36">
          <Link
            to="/"
            onClick={markIntroSkipped}
            className="inline-flex items-center gap-2 text-[13px] font-medium px-3 py-1.5 rounded-full border transition-all no-underline hover:-translate-x-0.5"
            style={{
              color: 'var(--ink-primary)',
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface-card)',
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Desk</span>
          </Link>
        </div>
      </header>
      <HamburgerDrawer />
    </>
  );
}
