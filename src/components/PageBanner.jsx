import { motion } from 'framer-motion';
import { GoldDivider, SectionEyebrow } from './GoldOrnament';

export default function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 bg-gradient-to-b from-[#3A0013] via-[#4A0018] to-[#59001C] text-[#FBF6EF] overflow-hidden border-b border-[#D6A64B]/30">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[24rem] rounded-full bg-[#D6A64B]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-4 sm:inset-6 rounded-2xl border border-[#D6A64B]/20"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionEyebrow light>{eyebrow}</SectionEyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FBF6EF] leading-tight"
        >
          {title}
        </motion.h1>

        <GoldDivider light />

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base lg:text-lg text-[#F5E6C8]/85 max-w-2xl mx-auto leading-relaxed font-light"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
