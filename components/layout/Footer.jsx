import React from 'react';
import { ArrowUp, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function Footer({ onNavigate }) {
  const { brand, socials } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#050404] py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-white"
          >
            <span>{brand.name.replace('.', '')}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
          </a>
          <p className="text-xs text-white/45">
            © {year} {brand.fullName}. Crafted with React, Three.js & GSAP.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: Mail, href: `mailto:${socials.email}`, label: 'Email' },
            { icon: Github, href: socials.github, label: 'GitHub' },
            { icon: Linkedin, href: socials.linkedin, label: 'LinkedIn' },
            { icon: Instagram, href: socials.instagram, label: 'Instagram' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noopener noreferrer'}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/65 transition hover:border-ember-500/50 hover:text-ember-400"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}

          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-ember-500/35 bg-ember-500/10 text-ember-400 transition hover:bg-ember-500 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
