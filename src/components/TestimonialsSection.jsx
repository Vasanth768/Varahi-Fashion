import { motion } from 'framer-motion';
import { Quote, Star, Info } from 'lucide-react';
import { GoldDivider, SectionEyebrow } from './GoldOrnament';

export default function TestimonialsSection({ testimonials }) {
  const hasSampleItems = testimonials.some((t) => t.is_sample);

  return (
    <section className="relative py-20 sm:py-28 bg-[#FBF6EF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-10 sm:mb-12">
          <SectionEyebrow>Client Reflections</SectionEyebrow>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4A0018]">
            Words of Appreciation
          </h2>
          <GoldDivider />

          {hasSampleItems && (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D6A64B]/55 bg-[#F5E6C8]/55 px-4 py-1.5 text-xs text-[#4A0018]">
              <Info className="w-3.5 h-3.5 text-[#680021] shrink-0" />
              <span>
                Sample testimonials shown as layout previews until real customer reviews are published in Admin.
              </span>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {testimonials.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-2xl border border-[#D6A64B]/35 bg-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_12px_36px_rgba(74,0,24,0.06)] hover:border-[#D6A64B] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[#D6A64B]" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating || 5 }).map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-[#D6A64B]" />
                    ))}
                  </div>

                  {item.is_sample && (
                    <span className="rounded-full bg-[#F5E6C8] border border-[#D6A64B]/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#680021]">
                      Sample Review
                    </span>
                  )}
                </div>

                <Quote className="w-7 h-7 text-[#D6A64B]/45" aria-hidden="true" />

                <p className="font-editorial text-xl sm:text-[22px] leading-relaxed italic text-[#24151B]">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#D6A64B]/20">
                <p className="text-sm font-semibold text-[#4A0018]">
                  {item.author_name}
                </p>
                <p className="text-xs text-[#680021]/80 mt-0.5">{item.occasion}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
