import { useState } from 'react';
import { ArrowLeft, Copy, Check, Printer } from 'lucide-react';
import { LANGUAGES, PROFILE } from '../data/portfolioData';
import { PageRoute } from '../types/portfolio';

interface ResumePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ResumePage({ onNavigate }: ResumePageProps) {
  const [copyStatus, setCopyStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyStatus('Email address copied to clipboard.');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyStatus(`Email: ${PROFILE.email}`);
    }
  };

  return (
    <main id="main" className="flex-1">
      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin py-section">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-lg print:hidden">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to portfolio</span>
          </button>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-body text-label-lg">Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Copy className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
              <span className="font-body text-label-lg">Copy email address</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface font-body text-label-lg cursor-pointer whitespace-nowrap"
            >
              Send message
            </button>
          </div>
        </div>
        <span
          role="status"
          aria-live="polite"
          className="block font-label text-label-md text-dark-secondary mb-gutter-sm min-h-6 print:hidden"
        >
          {copyStatus}
        </span>

        {/* CV Sheet Container */}
        <article className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xl">
          {/* CV Identity Header */}
          <header className="pb-gutter-lg border-b border-dark-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-secondary uppercase">
                Curriculum Vitae
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface">
                {PROFILE.name}
              </h1>
              <p className="font-headline text-headline-md text-dark-on-surface-variant">
                Software Developer
              </p>
            </div>

            <div className="flex flex-col md:items-end gap-gutter-xs font-label text-label-md text-dark-on-surface-variant">
              <span>{PROFILE.location}</span>
              <a href={`mailto:${PROFILE.email}`} className="text-dark-primary hover:underline">
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-on-surface hover:text-dark-primary hover:underline"
              >
                {PROFILE.linkedinLabel}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-on-surface hover:text-dark-primary hover:underline"
              >
                {PROFILE.githubLabel}
              </a>
              <a
                href={PROFILE.gumroadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-on-surface hover:text-dark-primary hover:underline"
              >
                {PROFILE.gumroadLabel}
              </a>
            </div>
          </header>

          {/* CV Two-Column Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Main Column: Summary, Experience, Education */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              {/* Summary */}
              <section className="flex flex-col gap-gutter-sm">
                <h2 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
                  Summary
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  Software developer with freelance experience across PHP, Laravel, CodeIgniter,
                  and SQL database design, alongside core Python, academic Django projects, and
                  full-stack progressive web application engineering in React 19, TypeScript,
                  Express, Firebase, and the Google Gemini API. Open to web, backend, Python, and
                  full-stack roles.
                </p>
              </section>

              {/* Experience */}
              <section className="flex flex-col gap-gutter-lg pt-gutter-lg border-t border-dark-outline-variant">
                <h2 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
                  Experience
                </h2>

                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      Signtech — Freelance Developer
                    </h3>
                    <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
                      Oct 2019 – Apr 2023 · Thrissur
                    </span>
                  </div>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Developed web applications using PHP, Laravel, and MySQL, focusing on
                    application logic, relational database structures, and complex SQL queries.
                    Followed security and coding standards and mentored junior developers on Git
                    and code review practices.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-dark-outline-variant">
                  <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      Minnitz 360 — Concurrent Freelance Developer
                    </h3>
                    <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
                      Dec 2019 – 2023 · Thrissur
                    </span>
                  </div>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Built backend logic and web modules with PHP, CodeIgniter, JavaScript, HTML5,
                    CSS3, and SQL. Collaborated with cross-functional teams, debugged existing web
                    applications, and improved application performance and reliability.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-dark-outline-variant">
                  <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      Independent Full-Stack PWAs — OurBasket &amp; FamBloom
                    </h3>
                    <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
                      Jan 2025 – Present
                    </span>
                  </div>
                  <p className="font-body text-body-md text-dark-on-surface-variant mb-gutter-xs">
                    Initially prototyped with ChatGPT Codex (OurBasket &amp; TogetherWell), then
                    redesigned in Stitch and rebuilt in Google AI Studio using React 19,
                    TypeScript, Tailwind CSS v4, Node.js/Express, Vite 8, Firebase Firestore &amp;
                    Auth, and the Google Gemini API (@google/genai):
                  </p>
                  <ul className="list-disc pl-5 space-y-1 font-body text-body-md text-dark-on-surface-variant">
                    <li>
                      <strong>OurBasket:</strong> Shared household shopping stream, voice batch
                      parsing, smart pantry restock, pack-size unit price comparator, server-side
                      Gemini receipt OCR, live trip broadcast, offline multi-tab Firestore sync,
                      and monthly budget analytics with Excel export (
                      <a
                        href="https://github.com/Pramishakp/our-basket-showcase"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-dark-primary hover:underline"
                      >
                        GitHub showcase
                      </a>
                      ).
                    </li>
                    <li>
                      <strong>FamBloom (formerly TogetherWell):</strong> Clinical menstrual cycle
                      engine (ACOG 21–35 day &amp; FIGO/WHO HMB &gt;80 mL standards), longitudinal
                      Recharts biomarker charts (BP, Glucose, HbA1c, TSH/T4, Hb/Ferritin, BMI),
                      cycle-synced Gemini coaching, 4-digit PIN &amp; client-side encryption,
                      1-page Clinician Brief, .ics exports, and Workbox PWA packaging for Play
                      Store TWA (
                      <a
                        href="https://github.com/Pramishakp/FamBloom-Portfolio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-dark-primary hover:underline"
                      >
                        GitHub showcase
                      </a>
                      ).
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-dark-outline-variant">
                  <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      Python &amp; Academic Django Projects
                    </h3>
                    <span className="font-label text-label-md text-dark-on-surface-variant">
                      Additional Project Work
                    </span>
                  </div>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Hands-on core Python experience and Django-based academic web projects
                    developed for college juniors, complemented by formal 2024 coursework in Python
                    for Data Science, Statistics, and Machine Learning.
                  </p>
                </div>
              </section>

              {/* Education */}
              <section className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-dark-outline-variant">
                <h2 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
                  Education
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-dark-on-surface">
                      Master of Computer Applications (MCA)
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      Calicut University · Completed Dec 2019
                    </p>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-dark-on-surface">
                      Bachelor of Computer Applications (BCA)
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      MES ASMABI College, Kodungallur · Apr 2016
                    </p>
                    <span className="font-label text-label-md text-dark-secondary">
                      BCA College Topper — Class of 2016
                    </span>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar Column: Skills, Certifications, Languages */}
            <aside className="lg:col-span-4 lg:border-l lg:border-dark-outline-variant lg:pl-gutter-xl flex flex-col gap-gutter-xl">
              {/* Technical Skills */}
              <section className="flex flex-col gap-gutter-md">
                <h2 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
                  Technical Skills
                </h2>
                <div className="flex flex-col gap-gutter-sm font-body text-body-md text-dark-on-surface-variant">
                  <div>
                    <strong className="block text-dark-on-surface">Backend &amp; Languages</strong>
                    <span>
                      Core PHP, Laravel, CodeIgniter, Core Python, Django, Node.js / Express,
                      JavaScript, TypeScript
                    </span>
                  </div>
                  <div>
                    <strong className="block text-dark-on-surface">Frontend &amp; PWA</strong>
                    <span>
                      React 19, Tailwind CSS v4, Recharts, Vite 8, PWA / Workbox, HTML5, CSS3
                    </span>
                  </div>
                  <div>
                    <strong className="block text-dark-on-surface">Databases &amp; Tools</strong>
                    <span>
                      MySQL, PostgreSQL, Firebase Firestore &amp; Auth, Git, VS Code, PyCharm
                    </span>
                  </div>
                  <div>
                    <strong className="block text-dark-on-surface">
                      AI Workflow, Design &amp; Data
                    </strong>
                    <span>
                      Stitch, Google AI Studio, Gemini API (@google/genai), ChatGPT Codex, Jupyter
                      Notebook, Google Colab, Tableau, PowerBI
                    </span>
                  </div>
                </div>
              </section>

              {/* Certifications */}
              <section className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-dark-outline-variant">
                <h2 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
                  Certifications (Learnbay)
                </h2>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-dark-on-surface-variant">
                  <li>
                    <strong className="block text-dark-on-surface">Python for Data Science</strong>
                    <span className="font-label text-label-md tabular-nums">
                      9 Feb 2024 · ID: 239nptbj
                    </span>
                  </li>
                  <li>
                    <strong className="block text-dark-on-surface">
                      Statistics &amp; ML for Data Science
                    </strong>
                    <span className="font-label text-label-md tabular-nums">
                      24 May 2024 · ID: 666oq79
                    </span>
                  </li>
                  <li>
                    <strong className="block text-dark-on-surface">
                      Tableau &amp; PowerBi for Data Science
                    </strong>
                    <span className="font-label text-label-md tabular-nums">
                      5 Aug 2024 · ID: 107142r8i
                    </span>
                  </li>
                </ul>
              </section>

              {/* Languages */}
              <section className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-dark-outline-variant">
                <h2 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
                  Languages
                </h2>
                <ul className="grid grid-cols-2 gap-gutter-sm font-body text-body-md text-dark-on-surface-variant">
                  {LANGUAGES.map((lang) => (
                    <li key={lang.name}>
                      <strong className="block text-dark-on-surface">{lang.name}</strong>
                      {lang.cvLevel}
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>
        </article>
      </section>
    </main>
  );
}
