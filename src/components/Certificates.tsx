import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  getCertificateAssetUrl,
  getCertificateFileType,
  type CertificateItem,
} from '../data/certificates';

gsap.registerPlugin(ScrollTrigger);

export function Certificates() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const unique = Array.from(new Set(CERTIFICATES.map((c) => c.category)));
    return ['All', ...unique];
  }, []);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'All') return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const activeCertificate: CertificateItem | null =
    activeCertIndex !== null
      ? (filteredCertificates[activeCertIndex] ?? null)
      : null;

  const closeModal = useCallback(() => {
    setActiveCertIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveCertIndex((idx) => {
      if (idx === null || filteredCertificates.length === 0) return null;
      return (idx - 1 + filteredCertificates.length) % filteredCertificates.length;
    });
  }, [filteredCertificates.length]);

  const showNext = useCallback(() => {
    setActiveCertIndex((idx) => {
      if (idx === null || filteredCertificates.length === 0) return null;
      return (idx + 1) % filteredCertificates.length;
    });
  }, [filteredCertificates.length]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.cert-card', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activeCertIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCertIndex, closeModal, showPrev, showNext]);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="section-shell bg-[var(--bg-primary)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">04 / CREDENTIALS</p>
            <h2 className="editorial-heading mt-4 text-[clamp(2rem,4vw,3.1rem)]">
              Certificates &amp; Achievements.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Verified assessments, industry job simulations, and participation
            records loaded dynamically from{' '}
            <code className="font-mono text-xs text-[var(--text-primary)]">
              src/data/certificates.ts
            </code>
            .
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveCertIndex(null);
                }}
                className={`border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                  selectedCategory === cat
                    ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-[var(--text-muted)]">
            {filteredCertificates.length}{' '}
            {filteredCertificates.length === 1 ? 'Document' : 'Documents'}
          </span>
        </div>

        {/* Certificate Grid */}
        {filteredCertificates.length === 0 ? (
          <div className="mt-10 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-10 text-center font-mono text-sm text-[var(--text-secondary)]">
            No certificates found in this category.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filteredCertificates.map((cert, index) => {
              const fileType = getCertificateFileType(cert.fileName);
              const assetUrl = getCertificateAssetUrl(cert.fileName);
              const imgFailed = !!failedImages[cert.id];

              return (
                <article
                  key={cert.id}
                  className="cert-card group flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 transition-colors duration-300 hover:border-[var(--border-strong)]"
                >
                  {/* Preview Viewport */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                    {fileType === 'image' && !imgFailed ? (
                      <button
                        type="button"
                        onClick={() => setActiveCertIndex(index)}
                        aria-label={`Preview ${cert.title}`}
                        className="block h-full w-full cursor-pointer bg-[var(--bg-subtle)] p-2.5"
                      >
                        <img
                          src={assetUrl}
                          alt={`${cert.title} certificate preview`}
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [cert.id]: true,
                            }))
                          }
                          className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </button>
                    ) : fileType === 'pdf' ? (
                      <div className="relative h-full w-full bg-[#191919]">
                        <iframe
                          src={`${assetUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                          title={`${cert.title} PDF preview`}
                          loading="lazy"
                          className="pointer-events-none h-full w-full border-0"
                        />
                        {/* Interactive overlay to open modal cleanly without trapping page scroll */}
                        <button
                          type="button"
                          onClick={() => setActiveCertIndex(index)}
                          aria-label={`Preview ${cert.title}`}
                          className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-4 text-left opacity-90 transition-opacity group-hover:opacity-100"
                        >
                          <span className="inline-flex items-center gap-1.5 border border-white/20 bg-black/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                            <FileText size={12} />
                            PDF Document
                          </span>
                          <span className="font-mono text-[11px] text-white/90">
                            Click to preview
                          </span>
                        </button>
                      </div>
                    ) : (
                      <div className="swiss-grid-bg flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <FileText
                          size={24}
                          strokeWidth={1.5}
                          className="text-[var(--text-secondary)]"
                        />
                        <p className="mt-3 font-mono text-xs text-[var(--text-primary)]">
                          {cert.fileName}
                        </p>
                      </div>
                    )}

                    {/* Top-right category badge */}
                    <span className="pointer-events-none absolute top-3 right-3 border border-[var(--border-strong)] bg-[var(--bg-primary)]/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[var(--text-primary)] uppercase backdrop-blur-sm">
                      {cert.category}
                    </span>
                  </div>

                  {/* Metadata & Actions */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
                        <span>{cert.issuer}</span>
                        {cert.issueDate && (
                          <span className="text-[var(--text-muted)]">
                            {cert.issueDate}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                        {cert.title}
                      </h3>

                      {cert.summary && (
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {cert.summary}
                        </p>
                      )}

                      {cert.credentialId && (
                        <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">
                          ID: {cert.credentialId}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                      <button
                        type="button"
                        onClick={() => setActiveCertIndex(index)}
                        className="inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-[var(--bg-primary)] uppercase transition-colors hover:bg-transparent hover:text-[var(--text-primary)]"
                      >
                        <Eye size={13} strokeWidth={1.7} />
                        <span>View Certificate</span>
                      </button>

                      <a
                        href={assetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[var(--border-subtle)] px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <span>Open in New Tab</span>
                        <ExternalLink size={13} strokeWidth={1.6} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal Preview for Images & PDFs */}
      {activeCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCertificate.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-[var(--border-strong)] bg-[var(--bg-primary)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                  {activeCertificate.issuer}
                  {activeCertificate.issueDate
                    ? ` · ${activeCertificate.issueDate}`
                    : ''}
                </p>
                <h3 className="font-display mt-1 truncate text-lg font-medium text-[var(--text-primary)]">
                  {activeCertificate.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={getCertificateAssetUrl(activeCertificate.fileName)}
                  download={activeCertificate.fileName}
                  className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Download size={13} />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href={getCertificateAssetUrl(activeCertificate.fileName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <ExternalLink size={13} />
                  <span className="hidden sm:inline">New Tab</span>
                </a>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  className="flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="relative flex-1 overflow-auto bg-[var(--bg-elevated)] p-3 md:p-5">
              {getCertificateFileType(activeCertificate.fileName) === 'image' ? (
                <div className="flex min-h-[55vh] items-center justify-center">
                  <img
                    src={getCertificateAssetUrl(activeCertificate.fileName)}
                    alt={activeCertificate.title}
                    className="max-h-[72vh] w-auto max-w-full object-contain"
                  />
                </div>
              ) : (
                <div className="h-[68vh] w-full bg-[#191919]">
                  <iframe
                    src={getCertificateAssetUrl(activeCertificate.fileName)}
                    title={activeCertificate.title}
                    className="h-full w-full border-0"
                  />
                </div>
              )}
            </div>

            {/* Modal Footer Pagination */}
            {filteredCertificates.length > 1 && (
              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-5 py-3">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <ArrowLeft size={14} />
                  <span>Previous</span>
                </button>

                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {(activeCertIndex ?? 0) + 1} / {filteredCertificates.length}
                </span>

                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span>Next</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
