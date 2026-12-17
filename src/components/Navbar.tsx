import { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { PageRoute } from '../types/portfolio';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-body text-label-lg text-dark-primary underline underline-offset-8 decoration-2 whitespace-nowrap shrink-0 cursor-pointer'
      : 'font-body text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer';

  const mobileLinkClass = (active: boolean) =>
    `flex items-center justify-between w-full min-h-[48px] px-gutter-md py-gutter-sm rounded-md border font-body text-body-lg text-left transition-colors duration-state-change ease-state-change cursor-pointer ${
      active
        ? 'border-dark-primary/40 bg-dark-primary/10 text-dark-primary font-bold'
        : 'border-transparent text-dark-on-surface hover:bg-dark-surface-container active:bg-dark-surface-container-high'
    }`;

  return (
    <>
      <header className="sticky top-0 z-30 bg-dark-surface/90 backdrop-blur-md border-b border-dark-outline-variant print:hidden">
      <nav
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg"
        aria-label="Main navigation"
      >
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'home')}
          className="font-label text-title-md text-dark-on-surface tracking-tight hover:text-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface rounded-sm"
        >
          <span className="text-dark-primary">&lt;</span>pramisha
          <span className="text-dark-primary"> /&gt;</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <div className="hidden md:flex items-center gap-gutter-xl">
          <button
            type="button"
            onClick={() =>
              currentPage === 'home'
                ? handleLinkClick('home', 'work')
                : handleLinkClick('case-study')
            }
            aria-current={currentPage === 'case-study' ? 'page' : undefined}
            className={navLinkClass(currentPage === 'case-study')}
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'about')}
            className={navLinkClass(false)}
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('experience')}
            aria-current={currentPage === 'experience' ? 'page' : undefined}
            className={navLinkClass(currentPage === 'experience')}
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('credentials')}
            aria-current={currentPage === 'credentials' ? 'page' : undefined}
            className={navLinkClass(currentPage === 'credentials')}
          >
            Credentials
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('resume')}
            aria-current={currentPage === 'resume' ? 'page' : undefined}
            className={navLinkClass(currentPage === 'resume')}
          >
            Resume
          </button>
        </div>

        {/* Zone 3: Theme toggle, 1 primary action + mobile drawer toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface font-body text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            Let’s connect
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobileNav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer"
          >
            <span
              className={`transition-transform duration-surface-enter ease-surface-enter motion-reduce:transition-none ${
                mobileOpen ? 'rotate-90' : 'rotate-0'
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      </nav>
      </header>

      {/* Touch-friendly Backdrop Blur Overlay */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`md:hidden fixed inset-x-0 top-20 bottom-0 z-20 bg-dark-surface/65 backdrop-blur-md transition-opacity duration-surface-enter ease-surface-enter motion-reduce:transition-none print:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-In Mobile Nav Drawer */}
      <aside
        id="mobileNav"
        aria-label="Mobile navigation drawer"
        aria-hidden={!mobileOpen}
        className={`md:hidden fixed top-20 right-0 bottom-0 z-30 w-full max-w-[320px] border-l border-dark-outline-variant bg-dark-surface-container-low/95 backdrop-blur-xl shadow-2xl px-gutter-md py-gutter-lg flex flex-col justify-between overflow-y-auto transition-all duration-surface-enter ease-surface-enter motion-reduce:transition-none print:hidden ${
          mobileOpen
            ? 'translate-x-0 opacity-100 pointer-events-auto visible'
            : 'translate-x-full opacity-0 pointer-events-none invisible'
        }`}
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="px-gutter-md pb-gutter-xs font-label text-label-sm text-dark-secondary uppercase tracking-wider">
            Navigation
          </span>

          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() =>
              currentPage === 'home'
                ? handleLinkClick('home', 'work')
                : handleLinkClick('case-study')
            }
            className={mobileLinkClass(currentPage === 'case-study')}
          >
            <span>Projects</span>
            <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
          </button>
          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleLinkClick('home', 'about')}
            className={mobileLinkClass(false)}
          >
            <span>About</span>
            <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
          </button>
          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleLinkClick('experience')}
            className={mobileLinkClass(currentPage === 'experience')}
          >
            <span>Experience</span>
            <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
          </button>
          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleLinkClick('credentials')}
            className={mobileLinkClass(currentPage === 'credentials')}
          >
            <span>Credentials</span>
            <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
          </button>
          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleLinkClick('resume')}
            className={mobileLinkClass(currentPage === 'resume')}
          >
            <span>Resume</span>
            <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-gutter-lg mt-gutter-lg border-t border-dark-outline-variant flex flex-col gap-gutter-sm">
          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleLinkClick('contact')}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-state-change ease-state-change font-body text-label-lg cursor-pointer"
          >
            <span>Let’s connect</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={onToggleTheme}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-md border border-dark-outline-variant bg-dark-surface text-dark-on-surface-variant hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change font-label text-label-md cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Switch to light theme</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span>Switch to dark theme</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

