import { motion } from 'framer-motion';
import {
  Scissors,
  Crown,
  Ruler,
  Sparkles,
  Gem,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { GoldDivider, SectionEyebrow } from './GoldOrnament';

const ICON_MAP = {
  Scissors,
  Crown,
  Ruler,
  Sparkles,
  Gem,
  CheckCircle2,
};

export default function ServicesSection({ services, onEnquireService }) {
  const activeServices = services.filter((s) => s.is_active !== false);

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#F5E6C8]/38 via-[#FBF6EF] to-[#FBF6EF]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 sm:mb-16">
          <SectionEyebrow>Bespoke Craftsmanship</SectionEyebrow>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4A0018]">
            Our Tailoring & Boutique Services
          </h2>
          <GoldDivider />
          <p className="text-sm sm:text-base text-[#24151B]/75 leading-relaxed">
            From bridal trousseaus and intricate aari handwork to everyday chudidars and precision fittings, every piece is shaped around you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {activeServices.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon_name] || Sparkles;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-[#D6A64B]/30 shadow-[0_14px_38px_rgba(74,0,24,0.06)] hover:shadow-[0_24px_55px_rgba(74,0,24,0.14)] hover:border-[#D6A64B] transition-all duration-500"
              >
                {/* Image Frame */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#4A0018]">
                  <img
                    src={service.image_url}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24151B]/70 via-transparent to-transparent" />

                  {/* Icon Medallion */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#4A0018]/90 border border-[#D6A64B]/60 text-[#D6A64B] flex items-center justify-center shadow-md backdrop-blur-sm">
                    <IconComponent className="w-4 h-4" />
                  </div>

                  {/* Price Tag */}
                  {service.price_label && (
                    <span className="absolute bottom-3.5 right-3.5 rounded-full bg-[#FBF6EF]/95 border border-[#D6A64B]/50 px-3.5 py-1 text-xs font-semibold text-[#4A0018] shadow-sm">
                      {service.price_label}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex-1 flex flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="font-editorial text-2xl font-semibold text-[#4A0018] group-hover:text-[#680021] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#24151B]/78">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D6A64B]/20 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#680021] hover:text-[#4A0018] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64B] rounded"
                    >
                      <span>Explore & Enquire</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D6A64B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#D6A64B] font-medium">
                      Bespoke
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
