import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CATEGORIES } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-reveal', {
        y: 24,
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

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-shell bg-[var(--bg-primary)]"
    >
      <div className="editorial-container">
        <div className="skills-reveal flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">02 / TECHNICAL STACK</p>
            <h2 className="editorial-heading mt-4 text-[clamp(2rem,4vw,3.1rem)]">
              Tools &amp; Foundations.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Technologies I have learned or am actively developing through
            coursework, problem solving, and practical software exploration.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-reveal mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className={`border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
              activeCategory === null
                ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Disciplines
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                setActiveCategory((prev) => (prev === cat.id ? null : cat.id))
              }
              className={`border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                activeCategory === cat.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Structured Swiss Skill Matrix */}
        <div className="mt-10 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          {SKILL_CATEGORIES.map((category) => {
            const isDimmed =
              activeCategory !== null && activeCategory !== category.id;

            return (
              <div
                key={category.id}
                className={`skills-reveal grid grid-cols-1 gap-6 py-8 transition-opacity duration-300 lg:grid-cols-12 lg:gap-8 lg:py-10 ${
                  isDimmed ? 'opacity-35' : 'opacity-100'
                }`}
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {category.index}
                    </span>
                    <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase">
                      {category.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
                    {category.description}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {category.items.map((skill) => (
                      <div
                        key={`${category.id}-${skill.name}`}
                        className="group flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-5 py-4 transition-colors duration-250 hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
                      >
                        <div>
                          <p className="font-display text-lg font-medium tracking-tight text-[var(--text-primary)]">
                            {skill.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                            {skill.context}
                          </p>
                        </div>
                        <span
                          className="h-2 w-2 border border-[var(--border-strong)] transition-colors duration-250 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
