import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { InteractiveOutlineProvider } from './context/InteractiveOutlineProvider';
import { PortfolioProvider } from './context/PortfolioContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ResumePage } from './pages/ResumePage';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <InteractiveOutlineProvider>
          <PortfolioProvider>
            <BrowserRouter>
              <div className="film-grain" aria-hidden="true" />
              <AnimatedRoutes />
            </BrowserRouter>
          </PortfolioProvider>
        </InteractiveOutlineProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
