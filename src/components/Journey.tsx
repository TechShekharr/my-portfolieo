import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_MILESTONES } from '../data/journey';

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.journey-item', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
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
      id="journey"
      ref={sectionRef}
      className="section-shell bg-[var(--bg-primary)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="section-kicker">05 / TIMELINE</p>
              <h2 className="editorial-heading mt-4 text-[clamp(2rem,4vw,3.1rem)]">
                My Journey.
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
                Academic foundation and verified learning milestones — structured
                to grow with future internships, coursework, and engineering
                projects.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative border-l border-[var(--border-subtle)] pl-7 md:pl-10">
              {JOURNEY_MILESTONES.map((item, idx) => (
                <li
                  key={item.id}
                  className={`journey-item relative ${
                    idx !== JOURNEY_MILESTONES.length - 1 ? 'pb-11' : ''
                  }`}
                >
                  {/* Precision timeline node */}
                  <span
                    className={`absolute top-1.5 -left-[33px] flex h-3 w-3 items-center justify-center border bg-[var(--bg-primary)] md:-left-[45px] ${
                      idx === 0
                        ? 'border-[var(--accent)]'
                        : 'border-[var(--border-strong)]'
                    }`}
                    aria-hidden="true"
                  >
                    {idx === 0 && (
                      <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                    )}
                  </span>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase">
                    <span className="text-[var(--accent)]">{item.period}</span>
                    <span className="text-[var(--text-muted)]">/</span>
                    <span className="text-[var(--text-secondary)]">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="font-display mt-2.5 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] md:text-[15px]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
