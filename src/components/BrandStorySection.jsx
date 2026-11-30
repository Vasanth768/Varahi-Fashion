import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SectionEyebrow } from './GoldOrnament';

const STORY_HIGHLIGHTS = [
  {
    title: 'Personalised Tailoring',
    detail: 'Patterned exclusively to your posture and proportions.',
  },
  {
    title: 'Attention to Detail',
    detail: 'Balanced necklines, concealed closures, and crisp piping.',
  },
  {
    title: 'Beautiful Finishing',
    detail: 'Hand-hemmed edges, silk-cotton linings, and neat margins.',
  },
  {
    title: 'Customer Comfort',
    detail: 'Breathable structure designed for effortless all-day wear.',
  },
  {
    title: 'Individual Style',
    detail: 'Silhouettes curated around your sarees, jewellery, and occasion.',
  },
];

export default function BrandStorySection({ settings }) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgParallax = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-20 sm:py-28 bg-[#FBF6EF] overflow-hidden"
    >
      {/* Subtle decorative radial champagne glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F5E6C8]/65 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Split Photography */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#D6A64B]/40 shadow-[0_24px_60px_rgba(74,0,24,0.14)] bg-[#4A0018]">
              <motion.div
                style={prefersReducedMotion ? undefined : { y: imgParallax }}
                className="aspect-[4/5] sm:aspect-[5/6] overflow-hidden"
              >
                <img
                  src="/images/varahi-fashion-tailoring-craftsmanship.webp"
                  alt="Artisan Zardosi and Aari embroidery craftsmanship on maroon silk at Varahi Fashion in Gudimangalam"
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover scale-105"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A0018]/65 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
                <div className="text-[#F5E6C8]">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#D6A64B] font-semibold">
                    The Atelier Craft
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl italic">
                    Hand-guided precision in every seam
                  </p>
                </div>
              </div>
            </div>

            {/* Offset Gold Frame Accent */}
            <div
              className="hidden sm:block pointer-events-none absolute -bottom-4 -right-4 w-full h-full rounded-2xl border border-[#D6A64B]/35 -z-10"
              aria-hidden="true"
            />

            {/* Floating Official Crest Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden sm:block absolute -top-6 -left-4 sm:-left-6 z-10"
            >
              <BrandLogo size="md" />
            </motion.div>
          </motion.div>

          {/* Right Brand Story Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <SectionEyebrow align="left">Our Story</SectionEyebrow>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] text-[#4A0018]">
              {settings.story_heading}
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#24151B]/85">
              {settings.story_body_primary}
            </p>

            <p className="text-base leading-relaxed text-[#24151B]/75">
              {settings.story_body_secondary}
            </p>

            {/* Five Tailoring Commitments */}
            <div className="pt-4 grid sm:grid-cols-2 gap-3.5">
              {STORY_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className={`rounded-xl border border-[#D6A64B]/30 bg-white/75 p-4 shadow-[0_6px_22px_rgba(74,0,24,0.04)] hover:border-[#D6A64B] transition-colors ${
                    idx === STORY_HIGHLIGHTS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#4A0018] text-[#D6A64B] shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <h3 className="font-editorial text-lg font-semibold text-[#4A0018]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#24151B]/75 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-3 text-sm text-[#680021] font-medium">
              <Sparkles className="w-4 h-4 text-[#D6A64B]" />
              <span>{settings.shop_description}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
