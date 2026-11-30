import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, CalendarHeart, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

const SPARKLE_PARTICLES = [
  { top: '18%', left: '12%', size: 4, delay: 0, duration: 5.5 },
  { top: '28%', left: '42%', size: 3, delay: 1.2, duration: 6.2 },
  { top: '64%', left: '16%', size: 5, delay: 0.7, duration: 5.8 },
  { top: '76%', left: '46%', size: 3, delay: 2.1, duration: 6.6 },
  { top: '22%', left: '72%', size: 4, delay: 1.5, duration: 5.2 },
  { top: '52%', left: '84%', size: 3, delay: 0.4, duration: 6.8 },
  { top: '80%', left: '76%', size: 4, delay: 1.9, duration: 5.9 },
];

export default function HeroSection({ settings, onBookAppointment }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#2E000F] text-[#FBF6EF] pt-24 pb-16 sm:pt-28"
    >
      {/* Editorial Background Photography with Gentle Zoom & Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY }}
        className="absolute inset-0 z-0"
      >
        <motion.img
          src="/images/varahi-fashion-designer-blouse-hero.webp"
          alt="Varahi Fashion bespoke bridal saree and antique-gold embroidered designer blouse crafted in Gudimangalam"
          width={1376}
          height={768}
          fetchPriority="high"
          decoding="async"
          initial={prefersReducedMotion ? false : { scale: 1.09 }}
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1.08, 1.01, 1.05] }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          className="w-full h-full object-cover object-[72%_20%] sm:object-right"
        />
        {/* Luxury editorial gradient overlays for crisp typography readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#24000C]/95 via-[#4A0018]/80 to-[#4A0018]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#24000C]/90 via-transparent to-[#24000C]/55" />
      </motion.div>

      {/* Subtle Architectural Gold Frame Hairlines */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 z-10 border border-[#D6A64B]/22 rounded-2xl"
        aria-hidden="true"
      />

      {/* Floating Antique Gold Particles */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
          {SPARKLE_PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              style={{
                top: p.top,
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
              }}
              animate={{
                y: [-8, 12, -8],
                opacity: [0.2, 0.85, 0.2],
                scale: [0.9, 1.35, 0.9],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#E9C579] shadow-[0_0_12px_rgba(214,166,75,0.85)]"
            />
          ))}
        </div>
      )}

      {/* Main Editorial Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-7">
            {/* Editorial Crest Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 rounded-full border border-[#D6A64B]/40 bg-[#4A0018]/75 backdrop-blur-md px-4 py-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D6A64B]" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#F5E6C8]">
                Bespoke Indian Couture & Tailoring
              </span>
            </motion.div>

            {/* Animated Heading Reveal */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                <span className="block text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.24em] text-[#D6A64B]">
                  Varahi Fashion • Designer Blouse &amp; Tailoring in Gudimangalam
                </span>
                <span className="block font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.03] tracking-tight text-[#FBF6EF]">
                  {settings.hero_heading}
                </span>
              </motion.h1>
            </div>

            {/* Animated Gold Hairline */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="origin-left flex items-center gap-3"
              aria-hidden="true"
            >
              <span className="h-px w-24 bg-gradient-to-r from-[#D6A64B] to-[#F5E6C8]" />
              <span className="h-2 w-2 rotate-45 bg-[#D6A64B]" />
              <span className="h-px w-10 bg-[#D6A64B]/50" />
            </motion.div>

            {/* Supporting Editorial Copy */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base sm:text-lg lg:text-xl leading-relaxed text-[#F5E6C8]/92 font-light"
            >
              {settings.hero_subheading}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/designs"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D6A64B] to-[#E6C174] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#24151B] shadow-[0_12px_32px_rgba(214,166,75,0.35)] hover:shadow-[0_16px_40px_rgba(214,166,75,0.5)] hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E6C8]"
              >
                Explore Our Designs
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => onBookAppointment()}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#F5E6C8]/55 bg-[#4A0018]/65 backdrop-blur-md px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#F5E6C8] hover:border-[#D6A64B] hover:bg-[#680021]/85 hover:text-[#FBF6EF] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64B]"
              >
                <CalendarHeart className="w-4 h-4 text-[#D6A64B]" />
                Book Your Appointment
              </button>
            </motion.div>

            {/* Boutique Pillars Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#D6A64B]/25 max-w-2xl"
            >
              {[
                'Designer Blouses',
                'Bridal Trousseau',
                'Aari & Zardosi',
                'Bespoke Fit',
              ].map((label) => (
                <div key={label} className="flex items-center gap-2 text-xs text-[#F5E6C8]/85 tracking-wide">
                  <span className="text-[#D6A64B]">✦</span>
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right-side Floating Brand Crest Card on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:col-span-5 justify-end"
          >
            <div className="rounded-2xl border border-[#D6A64B]/40 bg-[#4A0018]/78 backdrop-blur-md p-5 max-w-xs shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              <div className="flex justify-center mb-3">
                <BrandLogo size="lg" priority />
              </div>
              <p className="text-center text-xs leading-relaxed text-[#F5E6C8]/85">
                Handcrafted silhouettes designed individually for brides, festive occasions, and timeless everyday grace.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
