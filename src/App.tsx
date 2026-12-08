/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import ErrorBoundary from './components/ErrorBoundary';
import { PortfolioProvider } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import GallerySection from './components/GallerySection';
import WritingSection from './components/WritingSection';
import SocialSection from './components/SocialSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminDashboard from './components/admin/AdminDashboard';

function getIsAdminLocation(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/admin' ||
    window.location.pathname === '/admin/' ||
    window.location.search.includes('admin=1') ||
    window.location.hash === '#admin'
  );
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(getIsAdminLocation);

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(getIsAdminLocation());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const openAdmin = () => {
    if (window.location.pathname !== '/admin') {
      window.history.pushState(null, '', '/admin');
    }
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeAdmin = () => {
    if (getIsAdminLocation()) {
      window.history.pushState(null, '', '/');
    }
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ErrorBoundary>
      <PortfolioProvider>
        <MotionConfig reducedMotion="user">
          {isAdminRoute ? (
            <AdminDashboard onExitAdmin={closeAdmin} />
          ) : (
            <div className="min-h-screen bg-[#050505] text-[#F4F1EA]">
              <Navbar />
              <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <GallerySection />
                <WritingSection />
                <SocialSection />
                <ContactSection />
              </main>
              <Footer onOpenAdmin={openAdmin} />
            </div>
          )}
        </MotionConfig>
      </PortfolioProvider>
    </ErrorBoundary>
  );
}
