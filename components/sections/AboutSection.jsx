import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Cpu, Mountain, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import AnimatedCounter from '../ui/AnimatedCounter';
import TiltCard from '../ui/TiltCard';

const AboutCrystalCanvas = lazy(() => import('../three/AboutCrystalCanvas'));

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Sparkles,
  Cpu,
  Compass,
};

export default function AboutSection({ capabilities }) {
  const sectionRef = useRef();
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (capabilities.prefersReducedMotion) return;

      gsap.fromTo(
        '.about-reveal',
        {
          y: 24,
          rotateX: 14,
          opacity: 0.25,
          transformPerspective: 1100,
        },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-x-clip bg-gradient-to-b from-[#060505] via-[#0d0706] to-[#060505] py-12 sm:py-16"
    >
      {/* Ambient Burgundy/Orange Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-12 h-80 w-80 rounded-full bg-ember-500/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Narrative & Stats */}
          <div className="lg:col-span-7">
            <span className="about-reveal inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-ember-400">
              About Me
            </span>

            <h2 className="about-reveal mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {about.heading}
            </h2>

            <p className="about-reveal mt-5 text-base font-medium leading-relaxed text-white/85 sm:text-lg">
              {about.lead}
            </p>

            <div className="about-reveal mt-4 space-y-3 text-sm leading-relaxed text-white/65 sm:text-base">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            {/* Qualification, Travel, Industries & Languages */}
            <div className="about-reveal mt-6 space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 text-xs">
                <span className="text-white/55">
                  Qualification:{' '}
                  <strong className="font-semibold text-white">
                    {PORTFOLIO_DATA.brand.qualification}
                  </strong>
                </span>
                <span className="font-mono text-ember-400">
                  Languages: {about.languages.join(' • ')}
                </span>
              </div>

              {about.travel && (
                <div className="flex items-start gap-3 rounded-xl border border-ember-500/25 bg-ember-500/[0.06] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ember-500/35 bg-ember-500/15 text-ember-400">
                    <Mountain className="h-4 w-4" />
                  </div>
                  <div className="text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-semibold text-white">
                        {about.travel.title}
                      </span>
                      <span className="rounded-full border border-ember-500/35 bg-ember-500/15 px-2 py-0.5 font-mono text-[10px] text-ember-300">
                        Last Trip: {about.travel.lastTrip}
                      </span>
                    </div>
                    <p className="mt-1 leading-relaxed text-white/70">
                      {about.travel.description}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ember-400">
                  Industries Worked In
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {about.industries.map((industry) => (
                    <span
                      key={industry}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/75"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Animated Statistics Row */}
            <div className="about-reveal mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-2xl p-5 transition-colors duration-300 hover:border-ember-500/40"
                >
                  <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                    <span className="ember-text-gradient">
                      <AnimatedCounter
                        target={stat.value}
                        decimals={stat.decimals || 0}
                        suffix={stat.suffix}
                      />
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 3D Sculpture & Philosophy Pillars */}
          <div className="lg:col-span-5">
            <div className="about-reveal glass-panel-warm relative overflow-hidden rounded-3xl p-6">
              <div className="relative h-64 w-full sm:h-72">
                <Suspense fallback={null}>
                  <AboutCrystalCanvas
                    capabilities={capabilities}
                    scrollProgressRef={scrollProgressRef}
                  />
                </Suspense>
                <div className="pointer-events-none absolute bottom-2 left-2 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] text-white/55 backdrop-blur-md">
                  3D PHILOSOPHY CORE
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {about.pillars.map((pillar) => {
                  const Icon = ICON_MAP[pillar.icon] || Sparkles;
                  return (
                    <TiltCard key={pillar.title} maxTilt={5}>
                      <div className="rounded-2xl border border-white/10 bg-black/45 p-4 transition-colors hover:border-ember-500/40">
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ember-500/30 bg-ember-500/15 text-ember-400">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <h3 className="font-display text-sm font-semibold text-white">
                              {pillar.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-white/65">
                              {pillar.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
