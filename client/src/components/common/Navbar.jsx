import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Lock, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-panel border-white/10 bg-[#080B14]/85'
              : 'border border-white/5 bg-[#080B14]/45 backdrop-blur-md'
          }`}
        >
          {/* Brand */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 text-sm font-semibold text-textPrimary focus-visible:rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-gradient-to-br from-[#8B5CF6]/25 to-[#38BDF8]/20 font-display text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105">
              AP
            </span>
            <span className="hidden font-display tracking-tight sm:inline">
              {PERSONAL_INFO.name}
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-textMuted transition-colors hover:bg-white/5 hover:text-textPrimary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-2 text-xs font-semibold text-[#7DD3FC] transition-all hover:border-[#38BDF8]/70 hover:bg-[#38BDF8]/20 sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Let&apos;s Connect
            </a>

            <Link
              to="/admin/login"
              aria-label="Admin Portal"
              title="Admin Portal"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-textMuted transition-colors hover:border-[#8B5CF6]/50 hover:text-textPrimary"
            >
              <Lock className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-textPrimary md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="glass-panel mt-2 rounded-2xl p-4 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-2.5 text-sm font-medium text-textMuted transition-colors hover:bg-white/5 hover:text-textPrimary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
