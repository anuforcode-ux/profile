import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../utils/constants';
import { HeroCanvas } from '../three/HeroCanvas';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      {/* Subtle background grid & radial aura */}
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-[#8B5CF6]/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#38BDF8]/12 blur-[140px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono text-xs text-[#7DD3FC]">
            <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span>AI &bull; Machine Learning &bull; Full-Stack Engineering</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-textPrimary sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="gradient-text block sm:inline">{PERSONAL_INFO.name}.</span>
          </h1>

          <p className="mt-4 font-display text-xl font-medium text-[#C4B5FD] sm:text-2xl">
            {PERSONAL_INFO.title}
          </p>

          <p className="mt-4 font-mono text-sm text-[#38BDF8] sm:text-base">
            {PERSONAL_INFO.tagline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-textMuted sm:text-lg">
            Exploring Artificial Intelligence, Machine Learning, and practical software
            engineering at{' '}
            <span className="font-medium text-textPrimary">
              {PERSONAL_INFO.education.institution}
            </span>
            .
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              Explore My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
              <Mail className="h-4 w-4 text-[#38BDF8]" />
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-textMuted">
              Connect
            </span>
            <div className="h-px w-8 bg-white/15" />
            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111827]/70 text-textMuted transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]/60 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111827]/70 text-textMuted transition-all hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right: Interactive 3D Neural Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="glass-panel relative overflow-hidden rounded-3xl border-white/10 bg-[#111827]/40 p-2">
            <HeroCanvas />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-mono text-textMuted transition-colors hover:text-[#38BDF8] sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#8B5CF6]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
