import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useInteractiveOutline } from '../../context/InteractiveOutlineProvider';

/**
 * Ultra-clean minimalist navigation chrome:
 * Pure Day/Night icon + pure Hamburger menu icon (`≡`).
 * Drawer contains routes + Day/Night toggle only.
 */
export function HamburgerDrawer() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { isNight, toggleTheme } = useTheme();
  const { openLaptopTo, markIntroSkipped } = useInteractiveOutline();

  const go = (action: () => void) => {
    setOpen(false);
    action();
  };

  const navLinks = [
    { label: 'Desk', sub: 'home', action: () => navigate('/') },
    { label: 'About & Skills', sub: '/about', action: () => navigate('/about') },
    {
      label: 'Projects',
      sub: 'projects/',
      action: () => {
        markIntroSkipped();
        navigate('/');
        openLaptopTo('projects');
      },
    },
    {
      label: 'Certifications',
      sub: 'certifications/',
      action: () => {
        markIntroSkipped();
        navigate('/');
        openLaptopTo('certifications');
      },
    },
    {
      label: 'Work Experience',
      sub: 'experience/',
      action: () => {
        markIntroSkipped();
        navigate('/');
        openLaptopTo('experience');
      },
    },
    { label: 'Achievements', sub: '/achievements', action: () => navigate('/achievements') },
    { label: 'Resume', sub: '/resume', action: () => navigate('/resume') },
  ];

  return (
    <>
      <div className="fixed top-4 right-4 z-50 flex items-center gap-1.5 no-print">
        <button
          type="button"
          onClick={toggleTheme}
          className="w-8 h-8 rounded-full border backdrop-blur-md flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
          style={{
            backgroundColor: isNight ? 'rgba(20, 25, 38, 0.72)' : 'rgba(250, 248, 243, 0.78)',
            color: 'var(--ink-primary)',
            borderColor: 'var(--border-subtle)',
          }}
          aria-label={isNight ? 'Switch to Day Mode' : 'Switch to Night Mode'}
          title={isNight ? 'Day Mode' : 'Night Mode'}
        >
          {isNight ? <Sun className="w-3.5 h-3.5 text-[#FDE68A]" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
          style={{
            backgroundColor: isNight ? 'rgba(20, 25, 38, 0.78)' : 'rgba(250, 248, 243, 0.85)',
            color: 'var(--ink-primary)',
            borderColor: 'var(--border-strong)',
          }}
          aria-label="Open navigation menu"
          aria-expanded={open}
        >
          <Menu className="w-4 h-4" strokeWidth={1.9} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[300px] max-w-[86vw] p-7 border-l flex flex-col justify-between shadow-2xl"
              style={{
                backgroundColor: 'var(--surface-paper)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
              aria-label="Site navigation"
            >
              <div>
                <div className="flex items-center justify-between mb-10">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] opacity-55">
                    Navigation
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="p-1.5 rounded-full border-0 bg-transparent text-inherit hover:bg-black/10 cursor-pointer"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {navLinks.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => go(item.action)}
                      className="group w-full flex items-baseline justify-between py-2.5 px-2 -mx-2 rounded-lg border-0 bg-transparent text-left text-inherit cursor-pointer transition-colors hover:bg-black/5"
                    >
                      <span className="font-serif text-[22px] font-normal tracking-[-0.01em] group-hover:translate-x-1 transition-transform">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10.5px] opacity-45 group-hover:opacity-80">
                        {item.sub}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>

              <div
                className="pt-5 border-t"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg border text-[12px] font-mono cursor-pointer bg-transparent text-inherit"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span>Lighting</span>
                  <span>{isNight ? 'Night → Day' : 'Day → Night'}</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
