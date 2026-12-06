import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080B14]/90 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 font-display text-xs font-bold text-white">
                AP
              </span>
              <span className="font-display text-lg font-semibold text-textPrimary">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="mt-2 max-w-md text-sm text-textMuted">{PERSONAL_INFO.tagline}</p>
          </div>

          {/* Navigation links */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-textMuted">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-[#38BDF8]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Social links & Back-to-top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-textMuted transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-textMuted transition-colors hover:border-[#38BDF8]/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-textMuted transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3.5 py-2 text-xs font-semibold text-[#DDD6FE] transition-all hover:bg-[#8B5CF6]/25"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/5 pt-6 text-xs text-textMuted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. Built with React, Three.js, Express &amp;
            MongoDB.
          </p>
          <p className="font-mono text-[11px] text-textMuted/80">
            Chennai Institute of Technology &bull; B.E. CSE
          </p>
        </div>
      </div>
    </footer>
  );
}
