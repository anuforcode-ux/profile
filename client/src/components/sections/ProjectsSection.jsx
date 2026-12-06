import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FolderGit2, ExternalLink, Layers } from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { projectService } from '../../services/portfolioService';
import { PROJECT_CATEGORIES } from '../../utils/constants';
import { isValidHttpUrl } from '../../utils/validators';
import { ApiErrorState } from '../common/ApiErrorState';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const { data: projects, loading, error, refetch } = useFetch(projectService.getAll, []);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenProject = async (project) => {
    setSelectedProject(project);
    if (!project?._id) return;
    try {
      const response = await projectService.getById(project._id);
      if (response?.data) {
        setSelectedProject(response.data);
      }
    } catch {
      // Retain already-fetched project card data if detail refresh fails
    }
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects & Engineering Concepts"
          subtitle="Practical builds and AI-driven concepts clearly separating implemented scope from upcoming milestones."
        />

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border border-[#38BDF8]/70 bg-gradient-to-r from-[#8B5CF6]/25 to-[#38BDF8]/25 text-white shadow-glowBlue'
                    : 'border border-white/10 bg-[#111827]/60 text-textMuted hover:border-white/25 hover:text-textPrimary'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Loading / Error / Empty / Data States */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-96 animate-pulse rounded-3xl border border-white/5 bg-[#111827]/50"
              />
            ))}
          </div>
        ) : error ? (
          <ApiErrorState
            title="Unable to load projects from MongoDB"
            message={error}
            onRetry={refetch}
          />
        ) : filteredProjects.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-textPrimary">
              No projects found{activeCategory !== 'All' ? ` in "${activeCategory}"` : ''}.
            </p>
            <p className="mt-2 text-sm text-textMuted">
              Seed the database (`npm run seed`) or add new projects through the Admin Dashboard.
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isFeatured = index === 0 && activeCategory === 'All';
                return (
                  <motion.article
                    layout
                    key={project._id || project.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.3 }}
                    className={`glass-panel glass-panel-hover group flex flex-col justify-between overflow-hidden rounded-3xl p-6 ${
                      isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      {/* Visual Cover */}
                      <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#8B5CF6]/15 via-[#0D1322] to-[#38BDF8]/15">
                        {isValidHttpUrl(project.image) ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-40 items-center justify-between px-6">
                            <div>
                              <span className="font-mono text-[11px] uppercase tracking-wider text-[#7DD3FC]">
                                {project.category}
                              </span>
                              <p className="mt-1 font-display text-xl font-bold text-textPrimary">
                                {project.title}
                              </p>
                            </div>
                            <Layers className="h-10 w-10 text-[#8B5CF6]/65 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
                          </div>
                        )}

                        <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-[#080B14]/85 px-3 py-1 font-mono text-[11px] text-[#7DD3FC] backdrop-blur-md">
                          {project.status || 'In Progress'}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-display text-xl font-bold text-textPrimary transition-colors group-hover:text-[#38BDF8]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-textMuted">
                        {project.description}
                      </p>

                      {/* Implemented vs Planned summary */}
                      {(project.implementedFeatures?.length > 0 ||
                        project.upcomingFeatures?.length > 0) && (
                        <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                          {project.implementedFeatures?.length > 0 && (
                            <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
                              {project.implementedFeatures.length} Implemented
                            </span>
                          )}
                          {project.upcomingFeatures?.length > 0 && (
                            <span className="rounded-md border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2.5 py-0.5 text-[#7DD3FC]">
                              {project.upcomingFeatures.length} Upcoming / Concept
                            </span>
                          )}
                        </div>
                      )}

                      {/* Tech Stack Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {(project.technologies || []).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-textSecondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD] transition-colors hover:text-[#38BDF8]"
                      >
                        View Case Study
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-2">
                        {isValidHttpUrl(project.githubUrl) ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-textMuted transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
                          >
                            <FolderGit2 className="h-4 w-4" />
                          </a>
                        ) : (
                          <span
                            title={project.githubUrl || '[GITHUB_REPOSITORY_PLACEHOLDER]'}
                            className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] text-textMuted"
                          >
                            Repo Pending
                          </span>
                        )}

                        {isValidHttpUrl(project.liveUrl) && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-textMuted transition-colors hover:border-[#38BDF8]/50 hover:text-white"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
