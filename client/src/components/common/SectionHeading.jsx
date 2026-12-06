import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={centered ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-12 max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#C4B5FD] ${
          centered ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-textMuted sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}
