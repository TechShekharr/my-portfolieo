import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL_INFO } from '../data/social';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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
      id="about"
      ref={sectionRef}
      className="section-shell relative bg-[var(--bg-primary)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4">
            <div className="about-reveal lg:sticky lg:top-28">
              <p className="section-kicker">01 / ABOUT</p>
              <h2 className="editorial-heading mt-4 text-[clamp(2rem,4vw,3.1rem)]">
                A little about me.
              </h2>
              <div className="mt-8 border-t border-[var(--border-subtle)] pt-5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                <p className="text-[var(--text-primary)]">
                  {PERSONAL_INFO.education.degree}
                </p>
                <p className="mt-1">{PERSONAL_INFO.education.institution}</p>
                <p className="mt-0.5 text-[var(--text-muted)]">
                  {PERSONAL_INFO.education.location}
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-8">
            <div className="about-reveal space-y-6 text-base leading-[1.8] text-[var(--text-secondary)] md:text-[1.0625rem]">
              <p className="font-display text-xl leading-[1.45] font-normal tracking-[-0.015em] text-[var(--text-primary)] md:text-2xl">
                I am Sunny Shekhar, a Computer Science Engineering student
                passionate about technology, programming, and building
                meaningful digital experiences.
              </p>

              <p>
                Currently pursuing my B.Tech in Computer Science and Engineering
                at LNCT Group of Colleges in Bhopal, I spend my time exploring
                different programming languages, understanding how software
                works under the hood, and turning curiosity into practical
                solutions through code.
              </p>

              <p>
                My technical interests span software development, Artificial
                Intelligence, Machine Learning, Web Development, and emerging
                technologies. Right now, my focus is on strengthening my
                computer science fundamentals, building disciplined projects,
                and gaining hands-on industry exposure.
              </p>

              <p>
                I believe that learning never stops. Every problem is an
                opportunity to sharpen how I think, write cleaner systems, and
                grow toward becoming a software engineer who builds impactful
                products and solves real-world challenges.
              </p>
            </div>

            {/* Personal Philosophy Callout */}
            <blockquote className="about-reveal mt-12 border-l-2 border-[var(--accent)] bg-[var(--bg-elevated)] px-6 py-6 md:px-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                Personal Philosophy
              </p>
              <p className="font-display mt-2.5 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-2xl">
                “{PERSONAL_INFO.philosophy}”
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
