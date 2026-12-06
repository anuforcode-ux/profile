import { motion } from 'framer-motion';
import { Award, BadgeCheck, Code, ExternalLink, Trophy } from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { achievementService } from '../../services/portfolioService';
import { isValidHttpUrl } from '../../utils/validators';
import { ApiErrorState } from '../common/ApiErrorState';
import { SectionHeading } from '../common/SectionHeading';

function getAchievementIcon(category) {
  switch ((category || '').toLowerCase()) {
    case 'hackathon':
      return Trophy;
    case 'competition':
      return Code;
    case 'coursework':
      return BadgeCheck;
    default:
      return Award;
  }
}

export function AchievementsSection() {
  const { data: achievements, loading, error, refetch } = useFetch(
    achievementService.getAll,
    []
  );

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Credentials & Growth"
          title="Certifications & Achievements"
          subtitle="Editable portfolio entries for certifications, coursework, hackathons, and technical competitions — loaded dynamically from MongoDB."
        />

        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-48 animate-pulse rounded-2xl border border-white/5 bg-[#111827]/50"
              />
            ))}
          </div>
        ) : error ? (
          <ApiErrorState
            title="Unable to load certifications & achievements from MongoDB"
            message={error}
            onRetry={refetch}
          />
        ) : achievements.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center">
            <p className="font-display text-base font-semibold text-textPrimary">
              No credentials recorded in MongoDB yet.
            </p>
            <p className="mt-1.5 text-xs text-textMuted sm:text-sm">
              Run `npm run seed` or add entries via the Admin Dashboard.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item, idx) => {
              const Icon = getAchievementIcon(item.category);
              const hasVerification = isValidHttpUrl(item.verificationUrl);

              return (
                <motion.article
                  key={item._id || item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-textMuted">
                        {item.category || 'Credential'}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-textPrimary">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#7DD3FC]">{item.organization}</p>
                    <p className="mt-3 text-sm leading-relaxed text-textMuted">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                    <span className="font-mono text-[11px] text-textMuted">
                      {item.date || '[DATE PLACEHOLDER]'}
                    </span>

                    {hasVerification ? (
                      <a
                        href={item.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#38BDF8] hover:underline"
                      >
                        Verify
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-textMuted/70">
                        Verification Optional
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
