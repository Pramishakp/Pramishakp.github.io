/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PortfolioHomePage } from './pages/PortfolioHomePage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { CredentialsPage } from './pages/CredentialsPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';
import { CaseStudyId, PageRoute } from './types/portfolio';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Pramisha K P — Software Developer',
  'case-study': 'Case Study Detail — OurBasket & FamBloom — Pramisha K P',
  experience: 'Work Experience & Skills — Pramisha K P',
  credentials: 'Credentials & Certificates — Pramisha K P',
  resume: 'Resume & CV Preview — Pramisha K P',
  contact: 'Contact & Message — Pramisha K P',
};

function parseHashState(): { page: PageRoute; study: CaseStudyId } {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash.startsWith('case-study/fambloom') || hash.startsWith('case-study/togetherwell')) {
    return { page: 'case-study', study: 'fambloom' };
  }
  if (hash.startsWith('case-study')) {
    return { page: 'case-study', study: 'ourbasket' };
  }
  if (hash === 'experience-page') {
    return { page: 'experience', study: 'ourbasket' };
  }
  if (hash === 'credentials-page') {
    return { page: 'credentials', study: 'ourbasket' };
  }
  if (hash === 'resume') {
    return { page: 'resume', study: 'ourbasket' };
  }
  if (hash === 'contact-page') {
    return { page: 'contact', study: 'ourbasket' };
  }
  return { page: 'home', study: 'ourbasket' };
}

export default function App() {
  const initial = parseHashState();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyId>(initial.study);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('portfolio_theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashState();
      setCurrentPage(next.page);
      if (next.page === 'case-study') {
        setSelectedStudy(next.study);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback(
    (page: PageRoute, sectionId?: string) => {
      setCurrentPage(page);

      const hashMap: Record<PageRoute, string> = {
        home: sectionId ? `#${sectionId}` : '#home',
        'case-study': `#case-study/${selectedStudy}`,
        experience: '#experience-page',
        credentials: '#credentials-page',
        resume: '#resume',
        contact: '#contact-page',
      };

      window.history.pushState(null, '', hashMap[page]);

      if (page === 'home' && sectionId) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const target = document.getElementById(sectionId);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }, 30);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [selectedStudy]
  );

  const openCaseStudy = useCallback((studyId: CaseStudyId) => {
    setSelectedStudy(studyId);
    setCurrentPage('case-study');
    window.history.pushState(null, '', `#case-study/${studyId}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectStudy = useCallback((studyId: CaseStudyId) => {
    setSelectedStudy(studyId);
    window.history.replaceState(null, '', `#case-study/${studyId}`);
  }, []);

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface font-body antialiased flex flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {currentPage === 'home' && (
        <PortfolioHomePage onNavigate={navigateTo} onOpenCaseStudy={openCaseStudy} />
      )}
      {currentPage === 'case-study' && (
        <CaseStudyPage
          selectedStudy={selectedStudy}
          onSelectStudy={handleSelectStudy}
          onNavigate={navigateTo}
        />
      )}
      {currentPage === 'experience' && <ExperiencePage />}
      {currentPage === 'credentials' && <CredentialsPage />}
      {currentPage === 'resume' && <ResumePage onNavigate={navigateTo} />}
      {currentPage === 'contact' && <ContactPage />}

      <Footer />
    </div>
  );
}
