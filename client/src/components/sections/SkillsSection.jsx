import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Braces, Code2, Cpu, Database, Globe, Server, Terminal } from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { skillService } from '../../services/portfolioService';
import { SKILL_CATEGORIES } from '../../utils/constants';
import { ApiErrorState } from '../common/ApiErrorState';
import { SectionHeading } from '../common/SectionHeading';

const CATEGORY_ICON_MAP = {
  Programming: Terminal,
  Frontend: Globe,
  Backend: Server,
  Database: Database,
};

function getTechGlyph(name) {
  const lower = (name || '').toLowerCase();
  if (lower.includes('python') || lower.includes('c++')) return Code2;
  if (lower.includes('react') || lower.includes('html') || lower.includes('css')) return Braces;
  if (lower.includes('mongo') || lower.includes('sql')) return Database;
  if (
    lower.includes('node') ||
    lower.includes('express') ||
    lower.includes('django') ||
    lower.includes('fast')
  ) {
    return Server;
  }
  return Cpu;
}

export function SkillsSection() {
  const { data: skills, loading, error, refetch } = useFetch(skillService.getAll, []);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const dynamicCats = Array.from(new Set(skills.map((s) => s.category).filter(Boolean)));
    const ordered = SKILL_CATEGORIES.filter((c) => c === 'All' || dynamicCats.includes(c));
    const extras = dynamicCats.filter((c) => !ordered.includes(c));
    return [...ordered, ...extras];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return skills;
    return skills.filter((skill) => skill.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Tools & Technologies"
          subtitle="Organized by layer — loaded dynamically from MongoDB without artificial percentage scores."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2.5"
        >
          {categories.map((category) => {
            const active = activeCategory === category;
            const CategoryIcon = CATEGORY_ICON_MAP[category];
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border border-[#8B5CF6]/70 bg-gradient-to-r from-[#8B5CF6]/25 to-[#38BDF8]/20 text-white shadow-glowPurple'
                    : 'border border-white/10 bg-[#111827]/60 text-textMuted hover:border-white/25 hover:text-textPrimary'
                }`}
              >
                {CategoryIcon && <CategoryIcon className="h-3.5 w-3.5 text-[#38BDF8]" />}
                {category}
              </button>
            );
          })}
        </div>

        {/* Loading / Error / Empty / Data States */}
        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-24 animate-pulse rounded-2xl border border-white/5 bg-[#111827]/50"
              />
            ))}
          </div>
        ) : error ? (
          <ApiErrorState
            title="Unable to load skills from MongoDB"
            message={error}
            onRetry={refetch}
          />
        ) : filteredSkills.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center">
            <p className="font-display text-base font-semibold text-textPrimary">
              No skills found in MongoDB{activeCategory !== 'All' ? ` for "${activeCategory}"` : ''}.
            </p>
            <p className="mt-1.5 text-xs text-textMuted sm:text-sm">
              Seed the database (`npm run seed`) or add skills through the Admin Dashboard.
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => {
                const TechIcon = getTechGlyph(skill.name);
                return (
                  <motion.div
                    layout
                    key={skill._id || skill.name}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -4 }}
                    className="glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl p-4 sm:p-5"
                  >
                    <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-[#8B5CF6]/10 blur-xl transition-opacity group-hover:bg-[#38BDF8]/20" />
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080B14]/80 text-[#38BDF8] transition-colors group-hover:border-[#8B5CF6]/50 group-hover:text-[#A78BFA]">
                        <TechIcon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-textMuted">
                        {skill.category}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-textPrimary sm:text-lg">
                      {skill.name}
                    </h3>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
