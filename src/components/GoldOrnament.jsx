import { motion } from 'framer-motion';

export function GoldDivider({ className = '', light = false }) {
  const lineColor = light ? 'via-[#D6A64B]/70' : 'via-[#D6A64B]/60';
  const diamondColor = light ? 'border-[#F5E6C8]/80 bg-[#D6A64B]' : 'border-[#D6A64B] bg-[#D6A64B]';

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.7 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-12 sm:w-20 bg-gradient-to-r from-transparent ${lineColor}`} />
      <span className={`h-2 w-2 rotate-45 border ${diamondColor}`} />
      <span className="h-1.5 w-1.5 rounded-full bg-[#D6A64B]/70" />
      <span className={`h-2 w-2 rotate-45 border ${diamondColor}`} />
      <span className={`h-px w-12 sm:w-20 bg-gradient-to-l from-transparent ${lineColor}`} />
    </motion.div>
  );
}

export function SectionEyebrow({ children, light = false, align = 'center' }) {
  const alignCls = align === 'left' ? 'justify-start text-left' : 'justify-center text-center';
  return (
    <div className={`flex items-center gap-3 ${alignCls}`}>
      <span className="h-px w-8 bg-[#D6A64B]" aria-hidden="true" />
      <span
        className={`text-xs sm:text-[13px] font-semibold uppercase tracking-[0.28em] ${
          light ? 'text-[#F5E6C8]' : 'text-[#680021]'
        }`}
      >
        {children}
      </span>
      <span className="h-px w-8 bg-[#D6A64B]" aria-hidden="true" />
    </div>
  );
}
