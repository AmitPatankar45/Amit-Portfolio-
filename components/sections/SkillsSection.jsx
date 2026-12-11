import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import TiltCard from '../ui/TiltCard';

const SkillsOrbCanvas = lazy(() => import('../three/SkillsOrbCanvas'));

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection({ capabilities }) {
  const sectionRef = useRef();
  const scrollProgressRef = useRef(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_DATA.skills;
    return PORTFOLIO_DATA.skills.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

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
        '.skills-header-reveal',
        { y: 20, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );

      // Animate each visible skill card reliably per-card as it enters viewport
      gsap.utils.toArray('.skill-card-3d').forEach((card, idx) => {
        gsap.fromTo(
          card,
          {
            rotateX: 18,
            rotateY: -10,
            y: 22,
            opacity: 0.25,
            transformPerspective: 1000,
          },
          {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            opacity: 1,
            duration: 0.55,
            delay: (idx % 3) * 0.05,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#060505] py-12 sm:py-16"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-ember-500/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="skills-header-reveal inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-ember-400">
              Tech Ecosystem
            </span>
            <h2 className="skills-header-reveal mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Crafted With Modern{' '}
              <span className="ember-text-gradient">Technologies.</span>
            </h2>
          </div>

          <p className="skills-header-reveal max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
            From expressive WebGL scenes and fluid motion choreography to full-stack Node.js APIs
            and databases.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-header-reveal mt-6 flex flex-wrap gap-2">
          {PORTFOLIO_DATA.skillCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                  isActive
                    ? 'bg-ember-500 text-white shadow-ember-sm'
                    : 'border border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Orb + Skill Cards Grid */}
        <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: 3D Floating Tech Constellation */}
          <div className="glass-panel-warm relative h-[320px] overflow-hidden rounded-3xl p-4 sm:h-[380px] lg:sticky lg:top-24 lg:col-span-4 lg:h-[430px]">
            <div className="pointer-events-none absolute left-5 top-5 z-10">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ember-400">
                3D Stack Orbit
              </p>
              <p className="text-xs text-white/60">
                {hoveredSkill ? `Inspecting: ${hoveredSkill}` : 'Hover cards or filter categories'}
              </p>
            </div>
            <Suspense fallback={null}>
              <SkillsOrbCanvas
                capabilities={capabilities}
                activeCategory={activeCategory}
                hoveredSkill={hoveredSkill}
                scrollProgressRef={scrollProgressRef}
              />
            </Suspense>
          </div>

          {/* Right: Interactive Skill Cards */}
          <div className="skills-grid-wrap grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="skill-card-3d transition-all duration-300"
              >
                <TiltCard maxTilt={7} className="h-full rounded-2xl">
                  <div className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:border-ember-500/50 hover:shadow-ember-sm">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div
                          style={{
                            borderColor: `${skill.color}40`,
                            color: skill.color,
                          }}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border bg-black/50 font-mono text-xs font-bold transition-transform duration-300 group-hover:scale-110"
                        >
                          {skill.code}
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/55">
                          {skill.category === 'Creative Development' ? 'Creative' : skill.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-base font-semibold text-white transition-colors group-hover:text-ember-400">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                        {skill.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="text-[11px] font-medium text-white/50">{skill.level}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-ember-500/50 transition-all duration-300 group-hover:scale-150 group-hover:bg-ember-400 group-hover:shadow-ember-sm" />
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
