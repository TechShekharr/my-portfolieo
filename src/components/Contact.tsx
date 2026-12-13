import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { SOCIAL_CONFIG, SOCIAL_LINKS } from '../data/social';

gsap.registerPlugin(ScrollTrigger);

interface GitHubPublicProfile {
  login: string;
  public_repos: number;
  followers: number;
  html_url: string;
  bio: string | null;
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [githubProfile, setGithubProfile] = useState<GitHubPublicProfile | null>(
    null
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Only fetch real GitHub profile data if a real username is configured
  useEffect(() => {
    const username = SOCIAL_CONFIG.githubUsername.trim();
    if (!username || username === 'your-github-username') return;

    let cancelled = false;
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubPublicProfile | null) => {
        if (!cancelled && data && typeof data.public_repos === 'number') {
          setGithubProfile(data);
        }
      })
      .catch(() => {
        // Silently omit if offline or rate-limited; never show fake stats
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const renderIcon = (id: 'github' | 'linkedin' | 'email') => {
    switch (id) {
      case 'github':
        return <Github size={18} strokeWidth={1.6} />;
      case 'linkedin':
        return <Linkedin size={18} strokeWidth={1.6} />;
      case 'email':
        return <Mail size={18} strokeWidth={1.6} />;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-shell bg-[var(--bg-primary)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="contact-reveal section-kicker">06 / CONTACT</p>
            <h2 className="contact-reveal editorial-heading mt-4 text-[clamp(2.2rem,5vw,4rem)]">
              Have something in mind?
            </h2>
            <p className="contact-reveal mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              I&apos;m always interested in connecting with people, exploring
              ideas, and discussing technology.
            </p>

            <div className="contact-reveal mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${SOCIAL_CONFIG.email}`}
                className="group inline-flex items-center gap-2.5 border border-[var(--text-primary)] bg-[var(--text-primary)] px-6 py-3.5 font-mono text-xs tracking-[0.1em] text-[var(--bg-primary)] uppercase transition-colors hover:bg-transparent hover:text-[var(--text-primary)]"
              >
                <Mail size={15} strokeWidth={1.6} />
                <span>Send an Email</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-5 py-3.5 font-mono text-xs tracking-[0.08em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Email Copied' : SOCIAL_CONFIG.email}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Social Channels & Optional Real GitHub Profile */}
          <div className="contact-reveal flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.id === 'email' ? undefined : '_blank'}
                  rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="group flex items-center justify-between px-6 py-5 transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)]">
                      {renderIcon(item.id)}
                    </span>
                    <div>
                      <p className="font-display text-base font-medium text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="font-mono text-xs text-[var(--text-secondary)]">
                        {item.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.6}
                    className="text-[var(--text-muted)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
                  />
                </a>
              ))}
            </div>

            {/* Live GitHub Summary — only displayed when real GitHub data is retrieved */}
            {githubProfile && (
              <a
                href={githubProfile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--accent)] uppercase">
                    Live GitHub Profile
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--text-primary)]">
                    @{githubProfile.login} · {githubProfile.public_repos} public
                    repositories
                  </p>
                </div>
                <ArrowUpRight size={15} className="text-[var(--text-secondary)]" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
