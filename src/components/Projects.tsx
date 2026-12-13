import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { resolvePublicAsset } from '../data/social';

gsap.registerPlugin(ScrollTrigger);

function ProjectPreviewGraphic({ project }: { project: ProjectItem }) {
  if (project.screenshot) {
    return (
      <img
        src={resolvePublicAsset(project.screenshot)}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="swiss-grid-bg relative flex h-full w-full flex-col justify-between p-6 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
        <span>PROJECT // {project.index}</span>
        <span className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 text-[var(--text-muted)]">
          {project.status}
        </span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors duration-300 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
          <Layers size={20} strokeWidth={1.5} />
        </div>
        <p className="mt-4 font-mono text-xs text-[var(--text-primary)]">
          Placeholder Blueprint
        </p>
        <p className="mt-1 max-w-[260px] font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
          Configure in src/data/projects.ts when ready to publish
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono text-[10px] text-[var(--text-muted)]">
        <span>{project.technologies.join(' · ')}</span>
      </div>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 30,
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
      id="projects"
      ref={sectionRef}
      className="section-shell bg-[var(--bg-primary)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">03 / PROJECTS</p>
            <h2 className="editorial-heading mt-4 text-[clamp(2rem,4vw,3.1rem)]">
              Selected Work.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            A modular showcase designed to feature upcoming software, AI, and
            web engineering builds as they are completed and published.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className={`project-card group flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 transition-colors duration-300 hover:border-[var(--border-strong)] ${
                idx === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
              }`}
            >
              {/* Visual Frame */}
              <div
                className={`relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] ${
                  idx === 0
                    ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-r lg:border-b-0'
                    : 'aspect-[16/10]'
                }`}
              >
                <ProjectPreviewGraphic project={project} />
              </div>

              {/* Project Details */}
              <div
                className={`flex flex-1 flex-col justify-between p-6 md:p-8 ${
                  idx === 0 ? 'lg:col-span-5' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {project.index}
                    </span>
                    <span className="border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[var(--border-subtle)] pt-5">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-underline inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[var(--text-primary)] uppercase"
                    >
                      <FolderGit2 size={14} strokeWidth={1.6} />
                      <span>Source Code</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.6}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                      <FolderGit2 size={14} strokeWidth={1.6} />
                      <span>Repository link pending</span>
                    </span>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-underline inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.06em] text-[var(--accent)] uppercase"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.6}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
