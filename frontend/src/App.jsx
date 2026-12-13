import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ROUTE_PATHS } from './utils/constants';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AppRoutes } from './routes/AppRoutes';
import { WhatsAppFloatButton } from './components/common/WhatsAppFloatButton';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || ROUTE_PATHS.home);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || ROUTE_PATHS.home);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigatePage = useCallback((path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateSection = useCallback(
    (sectionId) => {
      const scrollToTarget = () => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (currentPath !== ROUTE_PATHS.home) {
        window.history.pushState({}, '', ROUTE_PATHS.home);
        setCurrentPath(ROUTE_PATHS.home);
        setTimeout(scrollToTarget, 80);
      } else {
        scrollToTarget();
      }
    },
    [currentPath],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#FDF9F3] text-[#0B1F4B]">
        <Navbar
          currentPath={currentPath}
          onNavigateSection={navigateSection}
          onNavigatePage={navigatePage}
        />

        <div className="flex-1">
          <AppRoutes
            currentPath={currentPath}
            onNavigateSection={navigateSection}
            onNavigatePage={navigatePage}
          />
        </div>

        <Footer
          onNavigateSection={navigateSection}
          onNavigatePage={navigatePage}
        />

        <WhatsAppFloatButton />
      </div>
    </MotionConfig>
  );
}
