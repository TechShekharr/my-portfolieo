import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  SOCIAL_LINKS,
  resolvePublicAsset,
} from '../data/social';
import { Scene3D, type ThemeMode } from './Scene3D';

interface HeroProps {
  theme: ThemeMode;
}

export function Hero({ theme }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const [photoAvailable, setPhotoAvailable] = useState(true);
  const [resumeStatus, setResumeStatus] = useState<string | null>(null);

  const profilePhotoUrl = resolvePublicAsset(PERSONAL_INFO.profileImage);
  const resumeUrl = resolvePublicAsset(PERSONAL_INFO.resumePath);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from(portraitWrapRef.current, {
        y: 24,
        opacity: 0,
        duration: 1,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleResumeClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setResumeStatus(null);
    try {
      const response = await fetch(resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      // Vite SPA fallback returns text/html with 200 if resume.pdf doesn't exist
      if (response.ok && !contentType.includes('text/html')) {
        const link = document.createElement('a');
        link.href = resumeUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.download = 'Sunny-Shekhar-Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Handled by fallback message below
    }
    setResumeStatus(
      'Resume file not added yet — place your PDF at public/resume.pdf to enable download.'
    );
  };

  const renderSocialIcon = (id: 'github' | 'linkedin' | 'email') => {
    switch (id) {
      case 'github':
        return <Github size={15} strokeWidth={1.6} />;
      case 'linkedin':
        return <Linkedin size={15} strokeWidth={1.6} />;
      case 'email':
        return <Mail size={15} strokeWidth={1.6} />;
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 md:pt-28 md:pb-24"
    >
      {/* Interactive Three.js / WebGL spatial backdrop */}
      <Scene3D theme={theme} />

      {/* Subtle radial readability scrim behind text on small screens */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-primary)]/40"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7">
            <div className="hero-reveal mb-6 flex items-center gap-3">
              <span
                className="inline-block h-1.5 w-1.5 bg-[var(--accent)]"
                aria-hidden="true"
              />
              <p className="section-kicker text-[var(--text-secondary)]">
                {PERSONAL_INFO.heroLabel}
              </p>
            </div>

            <h1 className="hero-reveal editorial-heading text-[clamp(2.65rem,6.2vw,5.25rem)]">
              {PERSONAL_INFO.heroHeading}
            </h1>

            <p className="hero-reveal font-display mt-5 max-w-2xl text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.3] font-normal tracking-[-0.02em] text-[var(--text-primary)]/90">
              {PERSONAL_INFO.heroSupporting}
            </p>

            <p className="hero-reveal mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:text-base">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 border border-[var(--text-primary)] bg-[var(--text-primary)] px-5 py-3 font-mono text-xs tracking-[0.1em] text-[var(--bg-primary)] uppercase transition-all duration-300 hover:bg-transparent hover:text-[var(--text-primary)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  size={15}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 border border-[var(--border-strong)] bg-[var(--bg-primary)]/60 px-5 py-3 font-mono text-xs tracking-[0.1em] text-[var(--text-primary)] uppercase backdrop-blur-sm transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Get In Touch</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={resumeUrl}
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 border border-[var(--border-subtle)] px-4 py-3 font-mono text-xs tracking-[0.1em] text-[var(--text-secondary)] uppercase transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Download size={14} strokeWidth={1.7} />
                <span>Download Resume</span>
              </a>
            </div>

            {resumeStatus && (
              <p
                role="status"
                className="mt-3 font-mono text-xs text-[var(--accent)]"
              >
                {resumeStatus}
              </p>
            )}

            {/* Social Links Bar */}
            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-6 border-t border-[var(--border-subtle)] pt-6">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                Connect
              </span>
              <div className="flex flex-wrap items-center gap-6">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="editorial-underline inline-flex items-center gap-2 py-0.5 font-mono text-xs tracking-[0.06em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {renderSocialIcon(item.id)}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Art-Directed Portrait Frame */}
          <div
            ref={portraitWrapRef}
            className="lg:col-span-5 lg:flex lg:justify-end"
          >
            <figure className="relative w-full max-w-[390px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 p-3 backdrop-blur-sm">
              {/* Swiss viewfinder corner ticks */}
              <span
                className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l border-[var(--accent)]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t border-r border-[var(--accent)]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[var(--accent)]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[var(--accent)]"
                aria-hidden="true"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-subtle)]">
                {photoAvailable ? (
                  <img
                    src={profilePhotoUrl}
                    alt="Portrait of Sunny Shekhar"
                    loading="eager"
                    decoding="async"
                    onError={() => setPhotoAvailable(false)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                ) : (
                  <div className="swiss-grid-bg flex h-full w-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                      <span>PORTRAIT FRAME</span>
                      <span className="text-[var(--accent)]">READY</span>
                    </div>

                    <div className="my-auto text-center">
                      <div className="font-display mx-auto flex h-24 w-24 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-primary)] text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                        {PERSONAL_INFO.monogram}
                      </div>
                      <p className="mt-5 font-mono text-xs text-[var(--text-primary)]">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="mt-2 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        Place your real photograph at
                        <br />
                        <code className="text-[var(--text-primary)]">
                          public/images/profile.jpg
                        </code>
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono text-[10px] text-[var(--text-muted)] uppercase">
                      <span>Natural Aspect 4:5</span>
                      <span>No AI Alteration</span>
                    </div>
                  </div>
                )}
              </div>

              <figcaption className="mt-3 flex items-center justify-between px-0.5 font-mono text-[11px] tracking-[0.06em] text-[var(--text-secondary)]">
                <span>{PERSONAL_INFO.name}</span>
                <span className="text-[var(--text-muted)]">
                  B.Tech CSE · Bhopal
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
