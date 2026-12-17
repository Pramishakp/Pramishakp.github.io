import { useState, useRef } from 'react';
import { X } from 'lucide-react';
import {
  EXPERIENCE_CARDS,
  SKILL_MATRIX_CARDS,
  SKILL_TO_EXPERIENCE_IDS,
} from '../data/portfolioData';
import { ExperienceFilter } from '../types/portfolio';

const EXPERIENCE_FILTERS: { key: ExperienceFilter; label: string }[] = [
  { key: 'all', label: 'All roles (4)' },
  { key: 'php', label: 'PHP & Backend' },
  { key: 'python', label: 'Python & Django' },
  { key: 'fullstack', label: 'Full-Stack & PWA' },
];

export function ExperiencePage() {
  const [filter, setFilter] = useState<ExperienceFilter>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const experienceListRef = useRef<HTMLElement | null>(null);

  const visibleCards = selectedSkill
    ? EXPERIENCE_CARDS.filter((card) =>
        (SKILL_TO_EXPERIENCE_IDS[selectedSkill] ?? []).includes(card.id)
      )
    : filter === 'all'
    ? EXPERIENCE_CARDS
    : EXPERIENCE_CARDS.filter((card) => card.category === filter);

  const handleRoleFilterClick = (key: ExperienceFilter) => {
    setSelectedSkill(null);
    setFilter(key);
  };

  const handleSkillBadgeClick = (skill: string) => {
    if (selectedSkill === skill) {
      setSelectedSkill(null);
      return;
    }

    setSelectedSkill(skill);
    setFilter('all');

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    experienceListRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const isTagHighlighted = (tag: string, skill: string | null) => {
    if (!skill) return false;
    const normalizedTag = tag.toLowerCase();
    const normalizedSkill = skill.toLowerCase();
    return (
      normalizedSkill.includes(normalizedTag) ||
      normalizedTag.includes(normalizedSkill)
    );
  };

  return (
    <main id="main" className="flex-1">
      {/* Page Header & Role Filter */}
      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin pt-gutter-xl pb-gutter-xl border-b border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <span className="font-label text-label-md text-dark-secondary uppercase">
            Experience &amp; Technical Capabilities
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
            Work Experience &amp; Skills
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            Concurrent freelance web development across PHP, Laravel, CodeIgniter, and SQL
            databases, paired with core Python, academic Django projects, and full-stack React 19
            PWAs built with Stitch and Google AI Studio.
          </p>

          {/* Role Filter Chips */}
          <div
            className="pt-gutter-sm flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter experience by focus area"
          >
            {EXPERIENCE_FILTERS.map((item) => {
              const active = !selectedSkill && filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleRoleFilterClick(item.key)}
                  className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-sm border transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-dark-primary bg-dark-primary text-dark-on-primary'
                      : 'border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface-variant hover:border-dark-primary hover:text-dark-primary'
                  }`}
                >
                  <span className="font-label text-label-md">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Work Experience Cards */}
      <section
        id="experience-list"
        ref={experienceListRef}
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin py-section"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              Chronology
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              Professional &amp; Project Experience
            </h2>
          </div>

          {selectedSkill ? (
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-label text-label-md text-dark-primary">
                Filtered by {selectedSkill} ({visibleCards.length})
              </span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change font-label text-label-md cursor-pointer whitespace-nowrap"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          ) : (
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
              Signtech and Minnitz 360 freelance engagements overlapped between 2019 and 2023.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {visibleCards.map((card) => (
            <article
              key={card.id}
              className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-dark-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`font-label text-label-md ${
                        card.kindAccent === 'primary' ? 'text-dark-primary' : 'text-dark-secondary'
                      }`}
                    >
                      {card.kind}
                    </span>
                    <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
                      {card.period}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-dark-on-surface">
                    {card.title}
                  </h3>
                </header>

                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {card.summary}
                </p>

                <ul className="list-disc pl-5 space-y-2 font-body text-body-md text-dark-on-surface-variant">
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-gutter-xs pt-gutter-md border-t border-dark-outline-variant">
                {card.tags.map((tag) => {
                  const highlighted = isTagHighlighted(tag, selectedSkill);
                  return (
                    <span
                      key={tag}
                      className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-state-change ease-state-change ${
                        highlighted
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'bg-dark-surface-container text-dark-on-surface-variant'
                      }`}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section
        id="skills-matrix"
        className="bg-dark-surface-container-low border-y border-dark-outline-variant py-section"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-secondary uppercase">
                Technical Matrix
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                Skills &amp; Engineering Toolkit
              </h2>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
              Select any skill below to filter related projects above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {SKILL_MATRIX_CARDS.map((card) => (
              <article
                key={card.title}
                className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md h-full"
              >
                <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-dark-outline-variant">
                  <h3 className="font-title text-title-lg text-dark-on-surface">{card.title}</h3>
                  <span
                    className={`font-label text-label-md ${
                      card.contextAccent === 'primary'
                        ? 'text-dark-primary'
                        : 'text-dark-secondary'
                    }`}
                  >
                    {card.context}
                  </span>
                </header>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {card.description}
                </p>
                <div
                  className="flex flex-wrap gap-gutter-xs"
                  role="group"
                  aria-label={`Filter projects by ${card.title}`}
                >
                  {card.items.map((item) => {
                    const active = selectedSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSkillBadgeClick(item)}
                        className={`px-gutter-sm py-gutter-xs rounded-sm border font-label text-label-md transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                          active
                            ? 'border-dark-primary bg-dark-primary text-dark-on-primary'
                            : 'border-transparent bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
