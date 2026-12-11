import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';

const HeroCanvas = lazy(() => import('../three/HeroCanvas'));

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ capabilities, onNavigate }) {
  const sectionRef = useRef();
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!capabilities.prefersReducedMotion) {
        gsap.from('.hero-stagger', {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power3.out',
          delay: 0.2,
          clearProps: 'transform',
        });
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  const { brand, heroTestimonial } = PORTFOLIO_DATA;
  const isDesktop = !capabilities.isMobile && !capabilities.isTablet;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex items-center overflow-hidden bg-[#060404] pt-20 pb-8 lg:pt-24 lg:pb-8"
    >
      {/* Deep Black -> Burnt Orange Radial Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-radial opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[22%] h-[480px] w-[480px] rounded-full bg-ember-500/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-[340px] w-[340px] rounded-full bg-[#7a1c08]/25 blur-[120px]"
      />

      {/* Full-bleed Desktop 3D Canvas — Zero right/left clipping, single WebGL context */}
      {isDesktop && (
        <div className="pointer-events-none absolute inset-0 z-10">
          <Suspense fallback={null}>
            <HeroCanvas capabilities={capabilities} scrollProgressRef={scrollProgressRef} />
          </Suspense>
        </div>
      )}

      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left Column — Exact Video Hierarchy */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <p className="hero-stagger text-base font-medium text-white/80 sm:text-lg">
            Hey, I&apos;m{' '}
            <span className="font-semibold text-ember-500">{brand.greetingName}</span> 👋
          </p>

          <h1 className="hero-stagger mt-2 font-display text-5xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl xl:text-[4.35rem]">
            {brand.role}
          </h1>

          <p className="hero-stagger mt-4 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
            {brand.tagline}
          </p>

          {/* Primary Orange Pill + Circular Top-Right Arrow Button */}
          <div className="hero-stagger mt-5 flex items-center gap-3.5">
            <MagneticButton
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center rounded-full bg-ember-500 px-7 py-3 text-sm font-semibold text-white shadow-ember-glow transition-all duration-300 hover:bg-ember-400"
            >
              Hire me
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={() => onNavigate('work')}
              aria-label="Explore Selected Work"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white/85 backdrop-blur-md transition-all duration-300 hover:border-ember-500/60 hover:bg-ember-500/15 hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          {/* Horizontal Divider */}
          <div className="hero-stagger my-5 h-px w-full max-w-md bg-gradient-to-r from-white/15 via-white/10 to-transparent" />

          {/* Floating Glassmorphism Quote Card */}
          <div className="hero-stagger glass-panel-warm max-w-[360px] rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
            <span className="block font-display text-2xl font-bold leading-none text-ember-500">
              “
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-[13px]">
              {heroTestimonial.quote}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ember-500 font-display text-xs font-bold text-white shadow-ember-sm">
                {heroTestimonial.initials}
              </div>
              <div>
                <p className="text-xs font-semibold text-white">{heroTestimonial.author}</p>
                <p className="text-[11px] text-white/50">{heroTestimonial.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet 3D Container */}
        {!isDesktop && (
          <div className="order-1 relative h-[380px] w-full sm:h-[440px]">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-48 w-48 animate-pulse rounded-full bg-ember-500/10 blur-xl" />
                </div>
              }
            >
              <HeroCanvas capabilities={capabilities} scrollProgressRef={scrollProgressRef} />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  );
}
