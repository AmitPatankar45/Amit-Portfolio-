import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import TiltCard from '../ui/TiltCard';
import ProjectPreviewModal from '../ui/ProjectPreviewModal';

gsap.registerPlugin(ScrollTrigger);

function ProjectPreviewArtwork({ theme }) {
  if (theme === 'crm-analytics') {
    const bars = [26, 40, 32, 54, 42, 68, 76, 92];
    return (
      <div className="relative flex h-48 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d0806] p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ember-500/20 blur-2xl"
        />
        <div className="relative z-10">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-3xl font-bold tracking-tight text-white">
              2,480
            </span>
            <span className="font-mono text-xs font-semibold text-ember-400">+18%</span>
          </div>
          <p className="mt-0.5 text-[11px] text-white/45">CRM records synced</p>
        </div>

        <div className="relative z-10 flex h-20 items-end gap-2 pt-3">
          {bars.map((height, idx) => (
            <div
              key={idx}
              style={{ height: `${height}%` }}
              className={`flex-1 rounded-t-md transition-all duration-500 group-hover:brightness-110 ${
                idx >= 6
                  ? 'bg-gradient-to-t from-ember-600 to-ember-400 shadow-[0_0_16px_rgba(255,94,20,0.45)]'
                  : 'bg-gradient-to-t from-ember-700/70 to-ember-500/75'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (theme === 'ops-chat') {
    return (
      <div className="relative flex h-48 w-full flex-col justify-center gap-2.5 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0806] p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember-500/15 blur-2xl"
        />
        <div className="relative z-10 self-start rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs text-white/85">
          REST API sync ready?
        </div>
        <div className="relative z-10 self-end rounded-2xl rounded-br-sm border border-ember-500/40 bg-ember-500/20 px-3.5 py-2 text-xs font-medium text-amberGlow shadow-[0_0_20px_rgba(255,94,20,0.18)]">
          Deployed &amp; verified ✓
        </div>
        <div className="relative z-10 self-start rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs text-white/85">
          Dashboard live now!
        </div>
      </div>
    );
  }

  // fleet-globe 3D wireframe globe preview
  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0d0806] p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-36 w-36 rounded-full bg-ember-500/20 blur-2xl"
      />
      <svg
        viewBox="0 0 220 160"
        className="relative z-10 h-full w-full max-w-[220px] transition-transform duration-700 group-hover:scale-105"
      >
        {/* Outer wireframe sphere */}
        <circle
          cx="110"
          cy="80"
          r="56"
          fill="rgba(255,94,20,0.04)"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
        />
        {/* Latitude ellipses */}
        <ellipse
          cx="110"
          cy="80"
          rx="56"
          ry="20"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <ellipse
          cx="110"
          cy="80"
          rx="48"
          ry="40"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
        {/* Longitude ellipses */}
        <ellipse
          cx="110"
          cy="80"
          rx="22"
          ry="56"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        {/* Glowing orange active rail corridor arcs */}
        <path
          d="M 58 68 Q 110 26 164 62"
          fill="none"
          stroke="#ff6b26"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 62 96 Q 114 128 158 84"
          fill="none"
          stroke="#ffb347"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        <circle cx="88" cy="48" r="3.5" fill="#ff5e14" />
        <circle cx="145" cy="54" r="3" fill="#ffb347" />
        <circle cx="122" cy="108" r="3.2" fill="#ff5e14" />
      </svg>
    </div>
  );
}

export default function ProjectsSection({ capabilities }) {
  const sectionRef = useRef();
  const cardsGridRef = useRef();
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (capabilities.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardsGridRef.current,
          start: 'top 94%',
          end: 'bottom 15%',
          scrub: 0.65,
        },
      });

      // Phase 1: 3D flip & depth reveal as cards enter viewport
      tl.fromTo(
        '.work-flip-card',
        {
          opacity: 0.2,
          y: 44,
          rotateY: -65,
          rotateX: 16,
          scale: 0.9,
          transformPerspective: 1200,
          transformOrigin: 'center center',
        },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          stagger: 0.12,
          duration: 0.55,
          ease: 'power2.out',
        }
      )
        // Phase 2: Subtle 3D tilt & staggered depth parallax as user scrolls past
        .to('.work-flip-card', {
          rotateX: -6,
          y: (i) => (i === 1 ? -16 : -6),
          duration: 0.45,
          ease: 'none',
        });
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-x-clip bg-gradient-to-b from-[#060404] via-[#130603] to-[#060404] py-12 sm:py-16"
    >
      {/* Centered Soft Orange Radial Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-ember-500/15 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Reference Video */}
        <div className="text-center">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-ember-500">
            SELECTED WORK
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Things I&apos;ve <span className="text-ember-500">shipped</span>
          </h2>
        </div>

        {/* 3-Column Scroll-Flipping Project Cards */}
        <div
          ref={cardsGridRef}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {PORTFOLIO_DATA.projects.map((project) => (
            <div key={project.id} className="work-flip-card">
              <TiltCard maxTilt={6} className="h-full rounded-3xl">
                <article className="glass-panel-warm group flex h-full flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:border-ember-500/50">
                  <div>
                    <ProjectPreviewArtwork theme={project.previewTheme} />

                    <div className="mt-5">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-ember-400">
                        {project.number} / PROJECT
                      </span>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-white transition-colors group-hover:text-ember-400">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/60 sm:text-sm">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 transition hover:text-ember-400"
                      >
                        <span>View live</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 text-xs text-white/50 transition hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
