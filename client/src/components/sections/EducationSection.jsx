import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, Award, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../utils/constants';
import { SectionHeading } from '../common/SectionHeading';

export function EducationSection() {
  const { education } = PERSONAL_INFO;

  const milestones = [
    {
      icon: Calendar,
      label: 'Current Year',
      value: education.currentYear,
      note: 'Editable academic year status',
    },
    {
      icon: Award,
      label: 'CGPA',
      value: education.cgpa,
      note: 'To be updated with official academic record',
    },
    {
      icon: BookOpen,
      label: 'Relevant Coursework',
      value: education.coursework,
      note: 'Core Computer Science & Engineering subjects',
    },
    {
      icon: Sparkles,
      label: 'Academic Achievements & Certifications',
      value: `${education.academicAchievements} • ${education.certificationsSummary}`,
      note: 'Verified academic honors & coursework credentials',
    },
  ];

  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education Timeline"
          subtitle="Foundational engineering education with transparent, editable academic details."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical glowing timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-[#8B5CF6] via-[#38BDF8] to-transparent sm:left-4"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel relative rounded-3xl p-6 sm:p-8"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#080B14] shadow-glowBlue sm:-left-[33px]"
            >
              <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
            </span>

            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-textPrimary sm:text-2xl">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#38BDF8] sm:text-base">
                    {education.degree}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-[#080B14]/70 px-3.5 py-1.5 font-mono text-xs text-textMuted sm:self-auto">
                <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {education.academicPeriod}
              </span>
            </div>

            {/* Editable Academic Placeholders */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {milestones.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/8 bg-[#080B14]/55 p-4 transition-colors hover:border-[#38BDF8]/35"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-textMuted">
                      <Icon className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-2 font-mono text-xs text-[#E2E8F0] sm:text-sm">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[11px] text-textMuted/80">{item.note}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
