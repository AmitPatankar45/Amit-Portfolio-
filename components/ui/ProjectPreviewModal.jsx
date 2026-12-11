import React, { useEffect } from 'react';
import { ExternalLink, Github, Layers, X, CheckCircle2 } from 'lucide-react';

export default function ProjectPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md transition-opacity duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel-warm relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-ember-500/60 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-ember-400">
              PROJECT {project.number}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-white/70">
              {project.category}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-white/75">{project.description}</p>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-5">
          <p className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-ember-400">
            <Layers className="h-4 w-4" />
            Architecture & Key Highlights
          </p>
          <ul className="mt-3 space-y-2.5 text-sm text-white/80">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
            Technologies Used
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-ember-500/25 bg-ember-500/10 px-3 py-1 text-xs font-medium text-ember-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ember-500 px-5 py-2.5 text-sm font-semibold text-white shadow-ember-sm transition hover:bg-ember-400"
          >
            <ExternalLink className="h-4 w-4" />
            Visit Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-ember-500/50 hover:bg-white/10"
          >
            <Github className="h-4 w-4" />
            Source Code
          </a>
        </div>
      </div>
    </div>
  );
}
