import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Compass, Layers, Lightbulb } from 'lucide-react';
import { PERSONAL_INFO } from '../../utils/constants';
import { SectionHeading } from '../common/SectionHeading';
import profilePhoto from '../../assets/anu-preetha.jpg';

const FOCUS_PILLARS = [
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning Curiosity',
    text: 'Exploring intelligent models and data-driven systems that turn complex signals into actionable insights.',
  },
  {
    icon: Lightbulb,
    title: 'Analytical Problem Solving',
    text: 'Breaking down real-world challenges logically from problem framing through clean, testable implementation.',
  },
  {
    icon: Layers,
    title: 'Practical Full-Stack Building',
    text: 'Bridging intuitive user interfaces with structured APIs and persistent databases.',
  },
  {
    icon: Compass,
    title: 'Continuous Exploration',
    text: 'Staying curious, experimenting with new frameworks, and sharpening engineering fundamentals.',
  },
];

export function AboutSection() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 12,
      rotateY: x * 12,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Logical Thinking Meets Creative Engineering"
          subtitle="Driven by curiosity, continuous learning, and a focus on building meaningful technology."
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 3D-Inspired Profile Placeholder Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div
              onMouseMove={handlePointerMove}
              onMouseLeave={resetTilt}
              style={{ perspective: '1000px' }}
              className="mx-auto max-w-sm"
            >
              <div
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="glass-panel relative overflow-hidden rounded-3xl p-6"
              >
                {/* Glowing perimeter accents */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#8B5CF6]/25 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#38BDF8]/25 blur-2xl" />

                {/* Profile photo */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">
                  <span className="absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-[#8B5CF6]/70" />
                  <span className="absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-[#38BDF8]/70" />
                  <span className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#38BDF8]/70" />
                  <span className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[#8B5CF6]/70" />
                  <img
                    src={profilePhoto}
                    alt={`${PERSONAL_INFO.name} profile`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B14] via-[#080B14]/85 to-transparent px-5 pb-5 pt-16 text-center">
                    <p className="font-display text-lg font-semibold text-textPrimary">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#7DD3FC]">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative + Pillars + Interest Tags */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-textPrimary/95 sm:text-lg">
                {PERSONAL_INFO.aboutMe}
              </p>

              {/* Focus Pillars */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {FOCUS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-white/8 bg-[#080B14]/60 p-4 transition-colors hover:border-[#8B5CF6]/40"
                    >
                      <div className="mb-2 flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#A78BFA]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-sm font-semibold text-textPrimary">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-textMuted">{pillar.text}</p>
                    </div>
                  );
                })}
              </div>

              {/* Personal Interest Tags */}
              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-textMuted">
                  Core Interests
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {PERSONAL_INFO.interestTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-3.5 py-1.5 text-xs font-medium text-[#BAE6FD] transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/15 hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
