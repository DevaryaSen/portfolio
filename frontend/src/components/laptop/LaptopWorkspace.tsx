import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  Briefcase,
  Code2,
  FileText,
  FolderGit2,
  Home,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  useInteractiveOutline,
  type LaptopFolderId,
} from '../../context/InteractiveOutlineProvider';
import { useTheme } from '../../context/ThemeContext';
import { usePortfolio } from '../../context/PortfolioContext';
import { useLiveDate } from '../../hooks/useLiveDate';
import { ProjectsFolderView } from './ProjectsFolderView';
import { CertsFolderView } from './CertsFolderView';
import { ExperienceFolderView } from './ExperienceFolderView';
import { SkillsFolderView } from './SkillsFolderView';

/**
 * Bespoke minimalist developer OS workspace with frosted translucent surface,
 * crisp left sidebar explorer for instant folder switching, live status bar,
 * and schema-strict views for every backend resource.
 */
export function LaptopWorkspace() {
  const { laptopOpen, initialLaptopFolder, closeLaptop } = useInteractiveOutline();
  const { isNight, toggleTheme } = useTheme();
  const { projects, certifications, experience } = usePortfolio();
  const liveDate = useLiveDate();
  const navigate = useNavigate();

  const [activeFolder, setActiveFolder] = useState<LaptopFolderId>(null);
  const [jumpTag, setJumpTag] = useState<string | null>(null);

  useEffect(() => {
    if (laptopOpen) {
      setActiveFolder(initialLaptopFolder);
      setJumpTag(null);
    } else {
      setActiveFolder(null);
      setJumpTag(null);
    }
  }, [laptopOpen, initialLaptopFolder]);

  useEffect(() => {
    if (!laptopOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeFolder) {
          setActiveFolder(null);
          setJumpTag(null);
        } else {
          closeLaptop();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [laptopOpen, activeFolder, closeLaptop]);

  const uniqueTagCount = (() => {
    const s = new Set<string>();
    projects.data.forEach((p) => p.tags.forEach((t) => s.add(t.trim())));
    return s.size;
  })();

  const folders = [
    {
      id: 'projects' as const,
      label: 'projects/',
      subtitle: projects.loading ? '…' : String(projects.data.length),
      icon: FolderGit2,
      color: '#C7922E',
    },
    {
      id: 'certifications' as const,
      label: 'certifications/',
      subtitle: certifications.loading ? '…' : String(certifications.data.length),
      icon: BadgeCheck,
      color: '#3F6F8A',
    },
    {
      id: 'experience' as const,
      label: 'experience/',
      subtitle: experience.loading ? '…' : String(experience.data.length),
      icon: Briefcase,
      color: '#466E57',
    },
    {
      id: 'skills' as const,
      label: 'skills/',
      subtitle: projects.loading ? '…' : String(uniqueTagCount),
      icon: Code2,
      color: '#635B78',
    },
    {
      id: 'resume' as const,
      label: 'resume',
      subtitle: '↗',
      icon: FileText,
      color: '#9C4838',
    },
  ];

  const pathDisplay = activeFolder
    ? `~/devarya/workspace/${activeFolder}/`
    : '~/devarya/workspace/';

  return (
    <AnimatePresence>
      {laptopOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 md:p-10"
          style={{ backgroundColor: 'rgba(6, 8, 14, 0.62)', backdropFilter: 'blur(9px)' }}
          onClick={closeLaptop}
          role="dialog"
          aria-modal="true"
          aria-label="Developer Workspace"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 14 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-6xl h-[88vh] max-h-[780px] rounded-[18px] overflow-hidden border shadow-[0_32px_96px_rgba(0,0,0,0.62)] flex flex-col backdrop-blur-2xl"
            style={{
              backgroundColor: isNight
                ? 'rgba(15, 19, 29, 0.88)'
                : 'rgba(248, 245, 238, 0.90)',
              borderColor: isNight
                ? 'rgba(242, 236, 224, 0.14)'
                : 'rgba(28, 22, 16, 0.18)',
              color: 'var(--ink-primary)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Minimalist Window Chrome / Status Bar */}
            <header
              className="h-10 px-4 flex items-center justify-between border-b shrink-0 font-mono text-[11px]"
              style={{
                backgroundColor: isNight
                  ? 'rgba(22, 27, 40, 0.72)'
                  : 'rgba(235, 230, 220, 0.75)',
                borderColor: 'var(--os-border)',
              }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={closeLaptop}
                    className="w-2.5 h-2.5 rounded-full bg-[#D96652] border border-black/20 cursor-pointer"
                    aria-label="Close workspace"
                  />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D8AE48] border border-black/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5F9A6E] border border-black/20" />
                </div>
                <span className="truncate opacity-75">{pathDisplay}</span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="p-1 rounded hover:bg-black/10 border-0 bg-transparent text-inherit cursor-pointer"
                  aria-label="Toggle Day or Night lighting"
                >
                  {isNight ? <Sun className="w-3.5 h-3.5 text-[#FDE68A]" /> : <Moon className="w-3.5 h-3.5" />}
                </button>
                <span className="opacity-60 hidden sm:inline">
                  {liveDate.weekdayShort} {liveDate.monthShort} {liveDate.dayNumber}
                </span>
                <button
                  type="button"
                  onClick={closeLaptop}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10.5px] cursor-pointer hover:bg-black/5 bg-transparent text-inherit"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <X className="w-3 h-3" />
                  esc
                </button>
              </div>
            </header>

            {/* Two-Pane Explorer: Left Sidebar + Main Editorial Canvas */}
            <div className="flex-1 min-h-0 flex flex-col md:flex-row">
              {/* Left Sidebar Explorer (horizontal chip bar on mobile, crisp vertical rail on desktop) */}
              <aside
                className="shrink-0 md:w-[216px] border-b md:border-b-0 md:border-r p-3 md:p-4 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto"
                style={{
                  backgroundColor: isNight
                    ? 'rgba(18, 23, 35, 0.5)'
                    : 'rgba(238, 234, 225, 0.55)',
                  borderColor: 'var(--os-border)',
                }}
                aria-label="Workspace explorer"
              >
                <div className="hidden md:block font-mono text-[9.5px] uppercase tracking-[0.2em] opacity-45 px-2.5 pb-2 pt-1">
                  Explorer
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setJumpTag(null);
                    setActiveFolder(null);
                  }}
                  className="shrink-0 flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg font-mono text-[11.5px] cursor-pointer border-0 transition-colors text-left"
                  style={{
                    backgroundColor:
                      activeFolder === null
                        ? isNight
                          ? 'rgba(253, 224, 71, 0.14)'
                          : 'rgba(26, 22, 18, 0.08)'
                        : 'transparent',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Home className="w-3.5 h-3.5 opacity-70" />
                    <span>overview</span>
                  </span>
                </button>

                {folders.map((folder) => {
                  const Icon = folder.icon;
                  const isActive = activeFolder === folder.id;
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => {
                        if (folder.id === 'resume') {
                          closeLaptop();
                          navigate('/resume');
                        } else {
                          setJumpTag(null);
                          setActiveFolder(folder.id);
                        }
                      }}
                      className="shrink-0 flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg font-mono text-[11.5px] cursor-pointer border-0 transition-colors text-left"
                      style={{
                        backgroundColor: isActive
                          ? isNight
                            ? 'rgba(253, 224, 71, 0.14)'
                            : 'rgba(26, 22, 18, 0.08)'
                          : 'transparent',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon
                          className="w-3.5 h-3.5"
                          style={{ color: folder.color }}
                          strokeWidth={1.8}
                        />
                        <span>{folder.label}</span>
                      </span>
                      <span className="text-[10px] opacity-45 hidden md:inline">
                        {folder.subtitle}
                      </span>
                    </button>
                  );
                })}
              </aside>

              {/* Main Pane */}
              <main className="flex-1 overflow-y-auto p-5 sm:p-8">
                <AnimatePresence mode="wait">
                  {activeFolder === null ? (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="h-full flex flex-col justify-between gap-8"
                    >
                      <div>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] opacity-45 m-0 mb-1.5">
                          ~/devarya/workspace
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-normal m-0">
                          Directories
                        </h2>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 my-auto py-4">
                        {folders.map((folder) => {
                          const Icon = folder.icon;
                          return (
                            <motion.button
                              key={folder.id}
                              type="button"
                              whileHover={{ scale: 1.045, y: -3 }}
                              whileTap={{ scale: 0.97 }}
                              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                              onClick={() => {
                                if (folder.id === 'resume') {
                                  closeLaptop();
                                  navigate('/resume');
                                } else {
                                  setJumpTag(null);
                                  setActiveFolder(folder.id);
                                }
                              }}
                              className="group flex flex-col items-center gap-2.5 p-4 rounded-xl border border-transparent hover:border-[var(--border-strong)] hover:bg-white/5 cursor-pointer bg-transparent text-inherit transition-colors focus-visible:outline-none"
                            >
                              <div className="relative w-18 h-15 flex items-center justify-center">
                                <svg
                                  viewBox="0 0 96 78"
                                  className="w-full h-full drop-shadow"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M6 16 C6 11 10 8 15 8 L34 8 C37 8 40 10 42 13 L45 17 L82 17 C86 17 90 20 90 25 L90 66 C90 70 86 73 82 73 L14 73 C9 73 6 70 6 66 Z"
                                    fill={folder.color}
                                    stroke="rgba(16,12,8,0.42)"
                                    strokeWidth="2"
                                    filter="brightness(0.84)"
                                  />
                                  <path
                                    d="M6 26 C6 22 9 19 13 19 L83 19 C87 19 90 22 90 26 L90 66 C90 70 87 73 83 73 L13 73 C9 73 6 70 6 66 Z"
                                    fill={folder.color}
                                    stroke="rgba(16,12,8,0.36)"
                                    strokeWidth="2"
                                  />
                                </svg>
                                <Icon className="absolute w-5.5 h-5.5 mt-2 text-[#FFFDF8]" strokeWidth={1.7} />
                              </div>

                              <div className="text-center">
                                <div className="font-mono text-[12px] font-medium">
                                  {folder.label}
                                </div>
                                <div className="font-mono text-[10px] opacity-50 mt-0.5">
                                  {folder.subtitle}
                                </div>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>

                      <div className="font-mono text-[10.5px] opacity-45 flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--os-border)' }}>
                        <span>esc to return to desk</span>
                        <span>live backend schemas</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`${activeFolder}-${jumpTag ?? ''}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-5"
                    >
                      <div
                        className="pb-4 border-b flex items-baseline justify-between gap-4"
                        style={{ borderColor: 'var(--os-border)' }}
                      >
                        <h2 className="font-serif text-3xl font-normal m-0 capitalize">
                          {activeFolder === 'experience' ? 'Work Experience' : activeFolder}
                        </h2>
                        <span className="font-mono text-[11px] opacity-50">
                          {pathDisplay}
                        </span>
                      </div>

                      {activeFolder === 'projects' && (
                        <ProjectsFolderView initialTag={jumpTag} />
                      )}
                      {activeFolder === 'certifications' && <CertsFolderView />}
                      {activeFolder === 'experience' && <ExperienceFolderView />}
                      {activeFolder === 'skills' && (
                        <SkillsFolderView
                          onSelectTag={(tag) => {
                            setJumpTag(tag);
                            setActiveFolder('projects');
                          }}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </main>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
