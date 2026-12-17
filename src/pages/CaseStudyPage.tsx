import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudyId, PageRoute } from '../types/portfolio';
import { EditorialImage } from '../components/EditorialImage';

interface CaseStudyPageProps {
  selectedStudy: CaseStudyId;
  onSelectStudy: (id: CaseStudyId) => void;
  onNavigate: (page: PageRoute) => void;
}

export function CaseStudyPage({
  selectedStudy,
  onSelectStudy,
  onNavigate,
}: CaseStudyPageProps) {
  const study = CASE_STUDIES[selectedStudy];

  return (
    <main id="main" className="flex-1">
      {/* Case Study Header & Switcher */}
      <section
        id="case-study-top"
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin pt-gutter-xl pb-gutter-xl border-b border-dark-outline-variant"
      >
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to portfolio</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-dark-secondary uppercase">
                Case study detail
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
                Engineering Case Studies
              </h1>
              <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                Full-stack architecture, core features, and evolution from ChatGPT Codex
                prototypes to Stitch and Google AI Studio progressive web apps.
              </p>
            </div>

            {/* Project Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Select project case study"
              className="inline-flex p-gutter-xs rounded border border-dark-outline-variant bg-dark-surface-container-low gap-gutter-xs self-start"
            >
              {(['ourbasket', 'fambloom'] as CaseStudyId[]).map((id) => {
                const active = selectedStudy === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    id={`cs-tab-${id}`}
                    aria-selected={active}
                    aria-controls={`cs-panel-${id}`}
                    type="button"
                    onClick={() => onSelectStudy(id)}
                    className={`px-gutter-md py-gutter-sm rounded-sm font-body text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary'
                        : 'bg-transparent text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {CASE_STUDIES[id].tabLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Active Case Study Panel */}
      <section
        id={`cs-panel-${study.id}`}
        role="tabpanel"
        aria-labelledby={`cs-tab-${study.id}`}
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin py-section flex flex-col gap-gutter-xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-md">
                {study.statusBadge}
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
                {study.statusMeta}
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              {study.title}
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              {study.summary}
            </p>
            <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
              {study.homeTags.map((tag) => (
                <span
                  key={tag}
                  className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container text-dark-on-surface-variant font-label text-label-md"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="pt-gutter-xs">
              <a
                href={study.githubShowcaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change font-label text-label-md whitespace-nowrap"
              >
                <span>View GitHub showcase</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low overflow-hidden">
              <EditorialImage
                src={study.imageSrc}
                alt={study.imageAlt}
                fallbackTitle={study.tabLabel}
                className="w-full h-auto block"
              />
            </figure>
          </div>
        </div>

        {/* Technical Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Problem & Solution / Overview */}
            <article className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-dark-primary uppercase">
                {study.problemAndSolution.heading}
              </span>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {study.problemAndSolution.body}
              </p>
            </article>

            {/* Core Feature Deep-Dives */}
            <article className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-dark-secondary uppercase">
                Core Feature Deep-Dives
              </span>
              <div className="flex flex-col divide-y divide-dark-outline-variant">
                {study.coreFlows.map((flow, index) => (
                  <div
                    key={flow.title}
                    className={`flex flex-col gap-gutter-xs ${
                      index === 0
                        ? 'pb-gutter-md'
                        : index === study.coreFlows.length - 1
                        ? 'pt-gutter-md'
                        : 'py-gutter-md'
                    }`}
                  >
                    <h3 className="font-title text-title-lg text-dark-on-surface">{flow.title}</h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                      {flow.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* Architecture & Engineering Highlights */}
            <article className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-dark-secondary uppercase">
                Architecture &amp; Engineering Highlights
              </span>
              <div className="flex flex-col divide-y divide-dark-outline-variant">
                {study.challenges.map((challenge, index) => (
                  <div
                    key={challenge.title}
                    className={`flex flex-col gap-gutter-xs ${
                      index === 0
                        ? 'pb-gutter-md'
                        : index === study.challenges.length - 1
                        ? 'pt-gutter-md'
                        : 'py-gutter-md'
                    }`}
                  >
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      {challenge.title}
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                      {challenge.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* Evolution & Build Workflow */}
            <article className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-dark-primary uppercase">
                Product Evolution &amp; Workflow
              </span>
              <h3 className="font-title text-title-lg text-dark-on-surface">
                {study.evolutionTitle}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {study.evolutionBody}
              </p>
            </article>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <article className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-dark-on-surface pb-gutter-sm border-b border-dark-outline-variant">
                Architecture &amp; Stack
              </h3>
              <dl className="flex flex-col gap-gutter-md">
                {study.architecture.map((row, idx) => (
                  <div
                    key={row.label}
                    className={
                      idx < study.architecture.length - 1
                        ? 'pb-gutter-sm border-b border-dark-outline-variant'
                        : ''
                    }
                  >
                    <dt className="font-label text-label-md text-dark-primary">{row.label}</dt>
                    <dd className="font-body text-body-md text-dark-on-surface-variant mt-1">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="pt-gutter-sm border-t border-dark-outline-variant">
                <a
                  href={study.githubShowcaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-primary hover:underline underline-offset-4"
                >
                  <span>{study.githubShowcaseUrl.replace('https://', '')}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}
