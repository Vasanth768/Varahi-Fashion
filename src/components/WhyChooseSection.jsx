import { motion } from 'framer-motion';
import { Palette, Ruler, Award, HeartHandshake, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_PILLARS } from '../data/defaultSiteData';
import { GoldDivider, SectionEyebrow } from './GoldOrnament';

const PILLAR_ICONS = {
  Palette,
  Ruler,
  Award,
  HeartHandshake,
  Sparkles,
};

export default function WhyChooseSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-gradient-to-br from-[#4A0018] via-[#59001C] to-[#360011] text-[#FBF6EF] overflow-hidden">
      {/* Subtle radial glow & architectural border */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[38rem] h-[38rem] rounded-full bg-[#D6A64B]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-4 sm:inset-6 rounded-3xl border border-[#D6A64B]/20"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 sm:mb-16">
          <SectionEyebrow light>The Varahi Promise</SectionEyebrow>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#FBF6EF]">
            Why Choose Varahi Fashion?
          </h2>
          <GoldDivider light />
          <p className="text-sm sm:text-base text-[#F5E6C8]/85 leading-relaxed">
            True luxury lies in how an outfit feels hours into a celebration — balanced, effortless, and unmistakably crafted for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon] || Sparkles;

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-2xl border border-[#D6A64B]/30 bg-[#3B0013]/65 backdrop-blur-sm p-6 flex flex-col items-center text-center space-y-4 hover:border-[#D6A64B] hover:bg-[#680021]/60 transition-all duration-400"
              >
                <div className="w-13 h-13 rounded-full border border-[#D6A64B]/60 bg-[#4A0018] text-[#D6A64B] flex items-center justify-center shadow-[0_0_24px_rgba(214,166,75,0.2)] group-hover:scale-105 transition-transform duration-300">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="font-editorial text-2xl font-semibold text-[#F5E6C8]">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed text-[#F5E6C8]/78">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
