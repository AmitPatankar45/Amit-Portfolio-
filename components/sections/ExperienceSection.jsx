import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import TiltCard from '../ui/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection({ capabilities }) {
  const sectionRef = useRef();
  const lineFillRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (capabilities.prefersReducedMotion) return;

      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.experience-timeline-wrap',
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.experience-item',
        {
          y: 26,
          x: 16,
          rotateY: -14,
          rotateX: 8,
          opacity: 0.25,
          transformPerspective: 1100,
        },
        {
          y: 0,
          x: 0,
          rotateY: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.experience-timeline-wrap',
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#060505] py-12 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#7a1d08]/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-ember-400">
            <Briefcase className="h-3.5 w-3.5" />
            Experience Timeline
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Where I&apos;ve Built <span className="ember-text-gradient">Impact.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/65 sm:text-base">
            Roles combining interactive frontend craftsmanship, WebGL experimentation, and scalable
            full-stack delivery.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="experience-timeline-wrap relative mt-9 pl-8 sm:pl-12">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-white/10 sm:left-5"
          />
          {/* Animated glowing orange scroll progress line */}
          <div
            ref={lineFillRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-ember-400 via-ember-500 to-amberGlow shadow-[0_0_16px_rgba(255,94,20,0.65)] sm:left-5"
          />

          <div className="space-y-6">
            {PORTFOLIO_DATA.experience.map((exp, idx) => (
              <div key={exp.id} className="experience-item relative">
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-ember-400 bg-[#060505] shadow-[0_0_14px_rgba(255,94,20,0.8)] sm:-left-[37px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-ember-400" />
                </span>

                <TiltCard maxTilt={4} className="rounded-3xl">
                  <div className="glass-panel-warm rounded-3xl p-6 transition-colors duration-300 hover:border-ember-500/45 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-xs font-semibold text-ember-400">
                          0{idx + 1} • {exp.company}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                          {exp.role}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-white/65">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-ember-500/30 bg-ember-500/10 px-3 py-1 font-mono text-ember-300">
                          <Calendar className="h-3.5 w-3.5" />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                          <MapPin className="h-3.5 w-3.5 text-ember-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white/75">
                      {exp.responsibilities.map((item, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
