import { useState, useRef, KeyboardEvent, PointerEvent } from 'react';
import {
  FileText,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import {
  CAREER_MILESTONES,
  CASE_STUDIES,
  CERTIFICATES,
  DEFAULT_STACK_DESC,
  IMAGES,
  LANGUAGES,
  PROFILE,
  STACK_TECH_ITEMS,
} from '../data/portfolioData';
import {
  CareerKey,
  CaseStudyId,
  PageRoute,
  StackTechId,
} from '../types/portfolio';
import { EditorialImage } from '../components/EditorialImage';

interface PortfolioHomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenCaseStudy: (studyId: CaseStudyId) => void;
}

export function PortfolioHomePage({
  onNavigate,
  onOpenCaseStudy,
}: PortfolioHomePageProps) {
  const [activeTech, setActiveTech] = useState<StackTechId | null>(null);
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [activeCareer, setActiveCareer] = useState<CareerKey>('signtech');
  const [copyStatus, setCopyStatus] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const careerTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedCareer =
    CAREER_MILESTONES.find((m) => m.key === activeCareer) ?? CAREER_MILESTONES[0];

  const activeTechDesc = activeTech
    ? STACK_TECH_ITEMS.find((t) => t.id === activeTech)?.description ?? DEFAULT_STACK_DESC
    : DEFAULT_STACK_DESC;

  const handleToggleTech = (techId: StackTechId) => {
    setActiveTech((prev) => (prev === techId ? null : techId));
  };

  const handleStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      setActiveTech(null);
    }
  };

  const handleStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      !stageRef.current
    ) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx * 4, y: ny * 3 });
  };

  const handleStagePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleCareerKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % CAREER_MILESTONES.length;
    else if (e.key === 'ArrowLeft')
      next = (idx - 1 + CAREER_MILESTONES.length) % CAREER_MILESTONES.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = CAREER_MILESTONES.length - 1;
    else return;

    e.preventDefault();
    setActiveCareer(CAREER_MILESTONES[next].key);
    careerTabRefs.current[next]?.focus();
  };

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
    <main id="main">
      {/* Hero Section */}
      <section
        id="home"
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin pt-gutter-xl pb-section lg:pt-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Hero Left: Identity & Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
                {PROFILE.name}
                <span className="text-dark-primary">.</span>
              </h1>
              <p className="font-headline text-headline-md text-dark-on-surface-variant">
                {PROFILE.role}
              </p>
            </div>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              I build web applications and enjoy working through the logic behind them. After
              freelance work with two development teams, I’m now building full-stack progressive
              web apps for household budgeting and clinical wellness.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('home', 'work')}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface font-body text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore projects
              </button>

              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface font-body text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>View resume</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface font-body text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                View experience
              </button>
            </div>

            <p className="font-label text-label-md text-dark-on-surface-variant">
              {PROFILE.shortLocation}
            </p>
          </div>

          {/* Hero Right: Workspace Photo & Orbiting Interactive Stack Cards */}
          <div className="lg:col-span-6 px-gutter-sm sm:px-gutter-md">
            <div
              id="workspaceStage"
              ref={stageRef}
              onKeyDown={handleStageKeyDown}
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              className="relative py-gutter-md"
            >
              <div
                id="workspaceFrame"
                style={{
                  transform:
                    parallax.x === 0 && parallax.y === 0
                      ? undefined
                      : `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                }}
                className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low overflow-hidden transition-transform duration-surface-enter ease-surface-enter"
              >
                <EditorialImage
                  src={IMAGES.heroWorkspace}
                  alt="Software developer desk with laptop, mechanical keyboard, coffee mug, plant, and warm brass lamp"
                  fallbackTitle="Developer Workspace"
                  className="w-full h-auto block"
                />
              </div>

              {/* 6 Orbiting Interactive Stack Cards */}
              <div role="group" aria-label="Interactive core technologies">
                {STACK_TECH_ITEMS.map((item) => {
                  const isTarget = activeTech === item.id;
                  const dimmed = activeTech !== null && !isTarget;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isTarget}
                      onClick={() => handleToggleTech(item.id)}
                      className={`stack-chip absolute ${item.positionClass} z-10 inline-flex items-center px-gutter-md py-gutter-xs rounded-sm border transition-all duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                        isTarget
                          ? 'border-dark-primary bg-dark-primary text-dark-on-primary'
                          : 'border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface-variant hover:border-dark-primary hover:text-dark-primary'
                      } ${dimmed ? 'opacity-70' : ''}`}
                    >
                      <span className="font-label text-label-md">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p
              id="stackDetail"
              aria-live="polite"
              className="mt-gutter-md font-body text-body-md text-dark-on-surface-variant min-h-6 text-center lg:text-left"
            >
              {activeTechDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section
        id="work"
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin py-section border-t border-dark-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              Selected projects
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
              What I’m building
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
            Two full-stack progressive web apps I’m developing around household budgeting and
            clinical wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
          {(['ourbasket', 'fambloom'] as CaseStudyId[]).map((studyId) => {
            const project = CASE_STUDIES[studyId];
            const isFamBloom = studyId === 'fambloom';
            return (
              <article
                key={project.id}
                className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low overflow-hidden flex flex-col"
              >
                <div className="relative border-b border-dark-outline-variant bg-dark-surface-container-low">
                  <EditorialImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fallbackTitle={project.tabLabel}
                    className="w-full h-auto block"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`font-label text-label-md ${
                          isFamBloom ? 'text-dark-primary' : 'text-dark-secondary'
                        }`}
                      >
                        {project.statusBadge}
                      </span>
                      <span className="font-label text-label-md text-dark-on-surface-variant">
                        {project.homeCategoryLabel}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-dark-on-surface">
                      {project.title}
                    </h3>
                  </header>

                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    {project.homeSummary}
                  </p>

                  <div className="flex flex-wrap gap-gutter-xs">
                    {project.homeTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container text-dark-on-surface-variant font-label text-label-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <details className="border-t border-dark-outline-variant pt-gutter-md group">
                    <summary className="flex items-center justify-between cursor-pointer list-none font-body text-label-lg text-dark-primary hover:underline">
                      <span>Technical architecture &amp; build notes</span>
                      <ChevronDown
                        className="w-5 h-5 transition-transform duration-state-change group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="pt-gutter-md flex flex-col gap-gutter-md text-body-md text-dark-on-surface-variant">
                      <div>
                        <h4 className="font-title text-title-md text-dark-on-surface mb-gutter-xs">
                          {project.homeFeatureTitle}
                        </h4>
                        <ul className="list-disc pl-5 space-y-1">
                          {project.homeFeatures.map((feat) => (
                            <li key={feat.label}>
                              <strong>{feat.label}:</strong> {feat.detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-title text-title-md text-dark-on-surface mb-gutter-xs">
                          {project.homeArchitectureTitle}
                        </h4>
                        <p>{project.homeArchitectureSummary}</p>
                      </div>
                    </div>
                  </details>

                  <div className="pt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-md">
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project.id)}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-primary hover:underline cursor-pointer"
                    >
                      <span>View full case study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={project.githubShowcaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-on-surface-variant hover:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>{project.githubShowcaseLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-gutter-md font-body text-body-md text-dark-on-surface-variant max-w-3xl">
          Build workflow: Both apps began as initial prototypes with ChatGPT Codex (OurBasket and
          TogetherWell), then were redesigned in Stitch and rebuilt as full-stack PWAs in Google AI
          Studio—where TogetherWell evolved into FamBloom.
        </p>

        {/* UI Design & Digital Products: Encoria */}
        <div className="mt-gutter-xl pt-gutter-xl border-t border-dark-outline-variant">
          <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-dark-secondary uppercase">
                UI Design &amp; Digital Products · Gumroad
              </span>
              <h3 className="font-headline text-headline-md text-dark-on-surface">
                Encoria v1.1 — Mobile UI Kit
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                A 10-screen high-contrast mobile UI kit for music groups, fan communities, and
                creator teams—built with Stitch and Tailwind CSS, featuring persisted Light &amp;
                Dark themes, interactive Fan/Studio modes, and a Design System spec.
              </p>
            </div>
            <a
              href={PROFILE.gumroadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change shrink-0 self-start md:self-center whitespace-nowrap"
            >
              <span className="font-body text-label-lg">View on Gumroad</span>
              <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="bg-dark-surface-container-low border-y border-dark-outline-variant py-section"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              About me
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
              A little about me
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg max-w-prose">
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              I like understanding what someone needs, working through the details, and seeing an
              idea take shape. My freelance work has involved application logic, database
              structures, and debugging existing applications.
            </p>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              I’m also interested in how an application feels to use. I’m looking for a team where
              I can contribute what I know, ask questions, and keep learning.
            </p>
          </div>
        </div>
      </section>

      {/* Career Journey */}
      <section
        id="experience"
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin py-section"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              Career journey
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
              My journey so far
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
            Freelance work, academic projects, and the full-stack PWAs I’m building now.
          </p>
        </div>

        {/* Horizontal Tabs */}
        <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low overflow-hidden">
          <div
            role="tablist"
            aria-label="Career milestones"
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-dark-outline-variant bg-dark-surface-container-low"
          >
            {CAREER_MILESTONES.map((milestone, idx) => {
              const isActive = milestone.key === activeCareer;
              return (
                <button
                  key={milestone.key}
                  ref={(el) => {
                    careerTabRefs.current[idx] = el;
                  }}
                  role="tab"
                  id={`tab-${milestone.key}`}
                  aria-selected={isActive}
                  aria-controls="career-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveCareer(milestone.key)}
                  onKeyDown={(e) => handleCareerKeyDown(e, idx)}
                  className={`text-left p-gutter-md border-b-2 transition-colors duration-state-change ease-state-change cursor-pointer ${
                    isActive
                      ? 'border-dark-primary bg-dark-surface-container-lowest text-dark-on-surface'
                      : 'border-transparent text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  <span
                    className={`block font-label text-label-md tabular-nums ${
                      isActive ? 'text-dark-primary' : 'text-dark-on-surface-variant'
                    }`}
                  >
                    {milestone.period}
                  </span>
                  <span className="block font-title text-title-md text-dark-on-surface mt-1">
                    {milestone.shortTitle}
                  </span>
                  <span className="block font-body text-body-md text-dark-on-surface-variant">
                    {milestone.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="career-panel"
            aria-labelledby={`tab-${selectedCareer.key}`}
            tabIndex={0}
            className="p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl"
          >
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-dark-primary uppercase">
                {selectedCareer.kind}
              </span>
              <h3 className="font-headline text-headline-md text-dark-on-surface">
                {selectedCareer.title}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {selectedCareer.description}
              </p>
              <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                {selectedCareer.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container text-dark-on-surface-variant font-label text-label-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-dark-outline-variant lg:pl-gutter-xl flex flex-col gap-gutter-md">
              <h4 className="font-label text-label-md text-dark-secondary uppercase">
                Experience highlights
              </h4>
              <ul className="list-disc pl-5 space-y-2 font-body text-body-md text-dark-on-surface-variant">
                {selectedCareer.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Note: Freelance engagements with Signtech and Minnitz 360 overlapped.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('experience')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-primary hover:underline cursor-pointer"
          >
            <span>Explore full experience &amp; skills matrix</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Toolkit & Education */}
      <section
        id="skills"
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin pb-section border-t border-dark-outline-variant pt-section"
      >
        <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
          <span className="font-label text-label-md text-dark-secondary uppercase">
            Tools &amp; education
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
            In my toolkit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          <div className="border-t border-dark-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-dark-on-surface">Development</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
              Core PHP · Laravel · CodeIgniter
              <br />
              Core Python · Django (academic projects)
              <br />
              React 19 · TypeScript · Tailwind CSS v4
              <br />
              Node.js / Express · Recharts · PWA / Workbox
            </p>
          </div>

          <div className="border-t border-dark-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-dark-on-surface">Data &amp; workflow</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
              MySQL · PostgreSQL · Firebase / Firestore
              <br />
              Vite 8 · Git · VS Code · PyCharm
              <br />
              Database design · SQL · Offline sync
            </p>
          </div>

          <div className="border-t border-dark-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-dark-on-surface">
              AI &amp; design tools
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
              Stitch · Google AI Studio · ChatGPT Codex
              <br />
              Google Gemini API (@google/genai)
              <br />
              Jupyter Notebook · Google Colab · Tableau / PowerBI
            </p>
          </div>
        </div>

        <div className="mt-gutter-xl pt-gutter-xl border-t border-dark-outline-variant grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-4">
            <h3 className="font-headline text-headline-md text-dark-on-surface">
              Where I started
            </h3>
          </div>
          <div className="md:col-span-4 flex flex-col gap-gutter-xs">
            <h4 className="font-title text-title-md text-dark-on-surface">
              Master of Computer Applications
            </h4>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Calicut University · Completed December 2019
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-gutter-xs">
            <h4 className="font-title text-title-md text-dark-on-surface">
              Bachelor of Computer Applications
            </h4>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              MES ASMABI College, Kodungallur · Calicut University · Completed April 2016
            </p>
          </div>
        </div>
      </section>

      {/* Credentials & Languages */}
      <section
        id="credentials"
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin pb-section border-t border-dark-outline-variant pt-section"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              Credentials
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              Still adding to the toolkit
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-gutter-xs">
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
              Courses completed alongside my development work.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('credentials')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-primary hover:underline cursor-pointer"
            >
              <span>View all credentials</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Certificates */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            {CERTIFICATES.map((cert) => (
              <article
                key={cert.id}
                className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-dark-primary">
                    {cert.homeCategoryLabel}
                  </span>
                  <h3 className="font-title text-title-lg text-dark-on-surface">{cert.title}</h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant tabular-nums">
                    {cert.issuer} · {cert.homeIssued} · ID: {cert.credentialId}
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container text-dark-on-surface-variant font-label text-label-md shrink-0 self-start sm:self-center">
                  Verified
                </span>
              </article>
            ))}
          </div>

          {/* Award & Languages */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="rounded-md border border-dark-outline-variant bg-dark-secondary-container p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-secondary-container uppercase">
                Academic distinction
              </span>
              <h3 className="font-title text-title-lg text-dark-on-secondary-container">
                BCA College Topper — Class of 2016
              </h3>
              <p className="font-body text-body-md text-dark-on-secondary-container">
                MES ASMABI College, affiliated with the University of Calicut.
              </p>
            </div>

            <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-dark-on-surface">Languages</h3>
              <div className="grid grid-cols-2 gap-gutter-md">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name}>
                    <strong className="block font-body text-title-md text-dark-on-surface">
                      {lang.name}
                    </strong>
                    <span className="font-body text-body-md text-dark-on-surface-variant">
                      {lang.shortLevel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Band */}
      <section
        id="contact"
        className="bg-dark-surface-container-low border-t border-dark-outline-variant text-dark-on-surface py-section"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              Let’s connect
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
              Have something in mind?
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
              Looking for someone to join your development team? I’m open to PHP, Laravel,
              CodeIgniter, web and backend roles, Python and junior Django opportunities, and
              full-stack React / AI-assisted web development.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md lg:pl-gutter-xl">
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-headline text-headline-md text-dark-on-surface underline underline-offset-4 hover:text-dark-secondary transition-colors duration-state-change ease-state-change break-all"
            >
              {PROFILE.email}
            </a>

            <div className="flex flex-wrap items-center gap-gutter-md">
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

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-dark-on-surface hover:text-dark-secondary underline underline-offset-4 whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-dark-on-surface hover:text-dark-secondary underline underline-offset-4 whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.gumroadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-dark-on-surface hover:text-dark-secondary underline underline-offset-4 whitespace-nowrap"
              >
                <span>Gumroad</span>
                <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
            </div>
            <span
              role="status"
              aria-live="polite"
              className="font-label text-label-md text-dark-secondary min-h-6"
            >
              {copyStatus}
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
