import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Layers,
  Lightbulb,
  Target,
  UserCheck,
  X,
} from 'lucide-react';
import { isValidHttpUrl } from '../../utils/validators';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-white/15 bg-[#0D1322]/95 p-6 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-textMuted transition-colors hover:border-white/30 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 font-mono text-xs text-[#C4B5FD]">
                  {project.category}
                </span>
                <span className="rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-mono text-xs text-[#7DD3FC]">
                  {project.status || 'In Progress'}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-textPrimary sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-textMuted sm:text-base">
                {project.description}
              </p>
            </div>

            {/* Project Visual Banner */}
            {isValidHttpUrl(project.image) ? (
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover"
                />
              </div>
            ) : (
              <div className="mt-6 flex h-36 items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#8B5CF6]/15 via-[#111827] to-[#38BDF8]/15 px-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                    Project Architecture Preview
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-textPrimary">
                    {project.title}
                  </p>
                </div>
                <Layers className="h-10 w-10 text-[#8B5CF6]/70" />
              </div>
            )}

            {/* Problem / Solution / Contribution */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-[#080B14]/70 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F472B6]">
                  <Target className="h-4 w-4" />
                  <span>Problem Statement</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-textMuted">
                  {project.problemStatement || '[EDITABLE PLACEHOLDER — Problem Statement]'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/8 bg-[#080B14]/70 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                  <Lightbulb className="h-4 w-4" />
                  <span>Solution</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-textMuted">
                  {project.solution || '[EDITABLE PLACEHOLDER — Solution]'}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/8 bg-[#080B14]/70 p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                <UserCheck className="h-4 w-4" />
                <span>My Contribution</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-textMuted">
                {project.myContribution || '[EDITABLE PLACEHOLDER — Contribution Details]'}
              </p>
            </div>

            {/* Implemented vs Upcoming Features */}
            {(project.implementedFeatures?.length > 0 || project.upcomingFeatures?.length > 0) && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.implementedFeatures?.length > 0 && (
                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Implemented Features</span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-textSecondary">
                      {project.implementedFeatures.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.upcomingFeatures?.length > 0 && (
                  <div className="rounded-2xl border border-[#38BDF8]/20 bg-[#38BDF8]/5 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#7DD3FC]">
                      <Clock className="h-4 w-4" />
                      <span>Planned / Concept Scope</span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-textMuted">
                      {project.upcomingFeatures.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Technologies Used */}
            <div className="mt-6">
              <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-textMuted">
                Technologies Used
              </p>
              <div className="flex flex-wrap gap-2">
                {(project.technologies || []).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-textPrimary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links Footer */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {isValidHttpUrl(project.githubUrl) ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <FolderGit2 className="h-4 w-4 text-[#8B5CF6]" />
                  View Repository
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs text-textMuted">
                  <FolderGit2 className="h-4 w-4" />
                  {project.githubUrl || '[GITHUB_REPOSITORY_PLACEHOLDER]'}
                </span>
              )}

              {isValidHttpUrl(project.liveUrl) ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Live Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs text-textMuted">
                  <ExternalLink className="h-4 w-4" />
                  {project.liveUrl || '[LIVE_DEMO_PLACEHOLDER]'}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
