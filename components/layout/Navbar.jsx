import React, { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';

export default function Navbar({ activeSection, onNavigate, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const normalizedActive =
    activeSection === 'projects' || activeSection === 'experience'
      ? 'work'
      : activeSection === 'about'
      ? 'skills'
      : activeSection;

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gradient-to-b from-[#060404]/95 via-[#060404]/70 to-transparent py-3 backdrop-blur-sm'
          : 'py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Minimal lowercase logo matching reference */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group inline-flex items-baseline font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
        >
          <span>{PORTFOLIO_DATA.brand.name.replace('.', '')}</span>
          <span className="text-ember-500 transition-transform duration-300 group-hover:scale-125">
            .
          </span>
        </a>

        {/* Center: Floating Dark Glass Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-300 lg:flex ${
            scrolled
              ? 'border-white/15 bg-black/75 shadow-glass'
              : 'border-white/12 bg-[#160c09]/65'
          }`}
        >
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = normalizedActive === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`relative rounded-full px-5 py-1.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-white/[0.06] text-ember-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Subtle Availability Dot + Resume Pill */}
        <div className="hidden items-center gap-3 lg:flex">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-white/70 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PORTFOLIO_DATA.brand.availability}</span>
          </div>

          <MagneticButton
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#120b09]/80 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition-all duration-300 hover:border-ember-500/50 hover:bg-ember-500/15 hover:text-white"
          >
            <FileText className="h-3.5 w-3.5 text-white/70" />
            <span>Resume</span>
          </MagneticButton>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md"
          >
            <FileText className="h-3.5 w-3.5 text-ember-400" />
            Resume
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-4 mt-3 overflow-hidden rounded-3xl border border-white/15 bg-[#0e0908]/95 p-4 backdrop-blur-2xl lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-white/80">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {PORTFOLIO_DATA.brand.availability}
            </div>
            <span className="font-mono text-[11px] text-white/40">MENU</span>
          </div>
          <div className="flex flex-col gap-1">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const isActive = normalizedActive === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'border border-ember-500/30 bg-ember-500/15 text-ember-400'
                      : 'text-white/80 hover:bg-white/5'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
