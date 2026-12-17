import { useState } from 'react';
import { CERTIFICATES, LANGUAGES } from '../data/portfolioData';
import { CertificateFilter } from '../types/portfolio';

const CERT_FILTERS: { key: CertificateFilter; label: string }[] = [
  { key: 'all', label: 'All certificates (3)' },
  { key: 'python-ml', label: 'Python & ML' },
  { key: 'bi', label: 'Data Visualization' },
];

export function CredentialsPage() {
  const [filter, setFilter] = useState<CertificateFilter>('all');

  const visibleCertificates =
    filter === 'all'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === filter);

  return (
    <main id="main" className="flex-1">
      {/* Page Header */}
      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin pt-gutter-xl pb-gutter-xl border-b border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <span className="font-label text-label-md text-dark-secondary uppercase">
            Verified Learning &amp; Academic Honors
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
            Credentials &amp; Certificates
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            Courses completed alongside my development work, academic distinctions from Calicut
            University, and working languages.
          </p>

          {/* Filter Chips */}
          <div
            className="pt-gutter-sm flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter certificates"
          >
            {CERT_FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.key)}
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

      {/* Certificates Grid */}
      <section
        id="certificates"
        className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin py-section"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              Coursework
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              Learnbay Certifications
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
            Completed in 2024 with verified credential IDs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleCertificates.map((cert) => (
            <article
              key={cert.id}
              className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-dark-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-md text-dark-primary">
                      {cert.categoryLabel}
                    </span>
                    <span className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container text-dark-on-surface font-label text-label-md">
                      Verified
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-dark-on-surface">
                    {cert.title}
                  </h3>
                </header>

                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {cert.description}
                </p>
              </div>

              <dl className="pt-gutter-md border-t border-dark-outline-variant flex flex-col gap-gutter-xs font-label text-label-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="text-dark-on-surface-variant">Issuer</dt>
                  <dd className="text-dark-on-surface">{cert.issuer}</dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="text-dark-on-surface-variant">Issued</dt>
                  <dd className="text-dark-on-surface tabular-nums">{cert.issued}</dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="text-dark-on-surface-variant">Credential ID</dt>
                  <dd className="text-dark-secondary tabular-nums">{cert.credentialId}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Academic Distinctions & Languages */}
      <section className="bg-dark-surface-container-low border-t border-dark-outline-variant py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              Academic Honors
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              Degrees &amp; Distinctions
            </h2>

            <div className="flex flex-col gap-gutter-md pt-gutter-sm">
              <div className="rounded-md border border-dark-outline-variant bg-dark-secondary-container p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-on-secondary-container uppercase">
                  Academic Distinction · Class of 2016
                </span>
                <h3 className="font-title text-title-lg text-dark-on-secondary-container">
                  BCA College Topper
                </h3>
                <p className="font-body text-body-md text-dark-on-secondary-container">
                  MES ASMABI College, Kodungallur · Affiliated with the University of Calicut
                  (Completed April 2016).
                </p>
              </div>

              <div className="rounded-md border border-dark-outline-variant bg-dark-surface p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-primary tabular-nums">
                  Completed December 2019
                </span>
                <h3 className="font-title text-title-lg text-dark-on-surface">
                  Master of Computer Applications (MCA)
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Calicut University
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Communication
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              Languages
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-md border border-dark-outline-variant bg-dark-surface p-gutter-lg flex flex-col gap-gutter-xs"
                >
                  <strong className="font-title text-title-lg text-dark-on-surface">
                    {lang.name}
                  </strong>
                  <span className="font-body text-body-md text-dark-on-surface-variant">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
