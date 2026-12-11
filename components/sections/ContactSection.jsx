import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';

const ContactParticlesCanvas = lazy(() => import('../three/ContactParticlesCanvas'));

gsap.registerPlugin(ScrollTrigger);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection({ capabilities }) {
  const { socials } = PORTFOLIO_DATA;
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject or project type.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 12) {
      nextErrors.message = 'Tell me a bit more about your idea (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('submitting');

    // Simulate async dispatch cleanly without blocking
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 650);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const socialItems = [
    {
      label: 'LinkedIn',
      handle: '/in/amit-patankar',
      href: socials.linkedin,
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      handle: '@amitpatankar-dev',
      href: socials.github,
      icon: Github,
    },
    {
      label: 'Instagram',
      handle: '@amitpatankar.dev',
      href: socials.instagram,
      icon: Instagram,
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#060505] via-[#160805] to-[#050404] py-12 sm:py-16"
    >
      {/* Animated 3D Particles & Glowing Rings */}
      <Suspense fallback={null}>
        <ContactParticlesCanvas
          capabilities={capabilities}
          scrollProgressRef={scrollProgressRef}
        />
      </Suspense>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-16 h-96 w-96 rounded-full bg-ember-500/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Heading & Social Channels */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-ember-400">
              Get In Touch
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s Build Something <span className="ember-text-gradient">Amazing.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
              Have an interesting idea or project in mind? Let&apos;s connect and create something
              extraordinary.
            </p>

            {/* Email Card with One-Click Copy */}
            <div className="glass-panel-warm mt-8 rounded-2xl p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                Direct Email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${socials.email}`}
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-white transition hover:text-ember-400 sm:text-base"
                >
                  <Mail className="h-4 w-4 text-ember-400" />
                  <span className="break-all">{socials.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-ember-500/50 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {socialItems.map(({ label, handle, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel group flex items-center justify-between rounded-2xl p-4 transition-all duration-300 hover:border-ember-500/50 hover:bg-ember-500/[0.06]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-white/80 transition group-hover:border-ember-500/40 group-hover:text-ember-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{label}</p>
                      <p className="text-xs text-white/55">{handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ember-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Validated Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel-warm rounded-3xl p-6 sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Message Received!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-white/70">
                    Thanks for reaching out. I&apos;ll review your project details and get back to
                    you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-7 rounded-full border border-ember-500/40 bg-ember-500/15 px-6 py-2.5 text-xs font-semibold text-ember-300 transition hover:bg-ember-500 hover:text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        Start a Conversation
                      </h3>
                      <p className="text-xs text-white/55">
                        All fields validated • Typical response under 24h
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-ember-500 shadow-ember-sm" />
                  </div>

                  {status === 'error' && Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                      <span>Please fix the highlighted fields before sending.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-white/75"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className={`w-full rounded-xl border bg-black/45 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-ember-500 ${
                          errors.name ? 'border-red-500/70' : 'border-white/15'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-white/75"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@company.com"
                        className={`w-full rounded-xl border bg-black/45 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-ember-500 ${
                          errors.email ? 'border-red-500/70' : 'border-white/15'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-medium text-white/75"
                    >
                      Project / Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="3D Interactive Product Launch / Full-Stack App"
                      className={`w-full rounded-xl border bg-black/45 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-ember-500 ${
                        errors.subject ? 'border-red-500/70' : 'border-white/15'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-white/75"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your timeline, goals, and vision..."
                      className={`w-full resize-none rounded-xl border bg-black/45 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-ember-500 ${
                        errors.message ? 'border-red-500/70' : 'border-white/15'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <a
                      href={`mailto:${socials.email}?subject=${encodeURIComponent(
                        formData.subject || 'Project Inquiry'
                      )}`}
                      className="text-xs text-white/50 underline-offset-4 transition hover:text-ember-400 hover:underline"
                    >
                      Or open in your default mail client
                    </a>

                    <MagneticButton
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center gap-2 rounded-full bg-ember-500 px-7 py-3.5 text-sm font-semibold text-white shadow-ember-glow transition hover:bg-ember-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
