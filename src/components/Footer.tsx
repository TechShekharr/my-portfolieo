import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/social';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-8">
      <div className="editorial-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
          <span>Designed &amp; Developed by {PERSONAL_INFO.name}.</span>
          <span className="hidden text-[var(--text-muted)] sm:inline">·</span>
          <span className="text-[var(--text-muted)]">
            {PERSONAL_INFO.education.location}
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 border border-[var(--border-subtle)] px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <span>Back to Top</span>
          <ArrowUp
            size={13}
            strokeWidth={1.7}
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </footer>
  );
}
