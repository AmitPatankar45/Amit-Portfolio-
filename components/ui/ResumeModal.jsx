import React, { useEffect } from 'react';
import { Download, Mail, MapPin, X, Briefcase, Sparkles, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const { brand, about, experience, skills } = PORTFOLIO_DATA;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const lines = [
      `${brand.fullName} — ${brand.role}`,
      `Department: ${brand.department} | Experience: ${brand.experienceYears}`,
      `Qualification: ${brand.qualification}`,
      `Languages Known: ${about.languages.join(', ')}`,
      `Contact: ${brand.email}`,
      '',
      'PROFESSIONAL SUMMARY',
      brand.tagline,
      '',
      'EXPERIENCE & QUALIFICATION',
      ...experience.flatMap((exp) => [
        `${exp.role} @ ${exp.company} (${exp.duration})`,
        ...exp.responsibilities.map((r) => `  - ${r}`),
        `  Stack: ${exp.technologies.join(', ')}`,
        '',
      ]),
      'INDUSTRIES WORKED IN',
      about.industries.join(', '),
      '',
      'CORE STRENGTHS',
      about.strengths.join(', '),
      '',
      'KEY SKILLS',
      skills.map((s) => s.name).join(' • '),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = brand.resumeFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md transition-opacity duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel-warm relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume preview"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-ember-500/60 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6 pr-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ember-500/30 bg-ember-500/10 px-3 py-1 text-xs font-medium text-ember-400">
              <Sparkles className="h-3.5 w-3.5" />
              {brand.department} • {brand.experienceYears}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              {brand.fullName}
            </h3>
            <p className="text-sm font-medium text-ember-400">{brand.role}</p>
            <div className="mt-2 flex flex-wrap gap-4 text-xs text-white/60">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-ember-500" />
                {brand.qualification}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-ember-500" />
                {about.languages.join(', ')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-ember-500" />
                {brand.email}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-full bg-ember-500 px-5 py-2.5 text-sm font-semibold text-white shadow-ember-sm transition hover:bg-ember-400"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-white/75">
              <Briefcase className="h-4 w-4 text-ember-500" />
              Experience &amp; Qualification
            </h4>
            <div className="mt-3 space-y-4">
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border border-white/10 bg-black/30 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-white">{exp.role}</p>
                    <span className="font-mono text-xs text-ember-400">{exp.duration}</span>
                  </div>
                  <p className="text-xs text-white/60">{exp.company}</p>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-white/75">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/75">
              Key Skills
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/75">
              Core Strengths &amp; Industries
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {about.strengths.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-ember-500/25 bg-ember-500/10 px-3 py-1 text-xs text-ember-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
