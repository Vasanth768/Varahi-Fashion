import { motion } from 'framer-motion';
import { ExternalLink, PenLine, Star } from 'lucide-react';
import { GoldDivider, SectionEyebrow } from './GoldOrnament';

export const GOOGLE_REVIEW_URL = 'https://g.page/r/Ca74KVLwyNcaECE/review';

function GoogleGMark({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.56-5.15 3.56-8.66z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3.01c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.11A11.99 11.99 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.21 7.21 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.61H1.28A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.28 6.61l4 3.11c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export default function GoogleReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative py-20 sm:py-28 bg-[#FBF6EF] overflow-hidden"
    >
      {/* Subtle decorative warm champagne aura */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] rounded-full bg-[#F5E6C8]/55 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-[#D6A64B]/45 bg-gradient-to-b from-white via-[#FBF6EF] to-white p-8 sm:p-12 lg:p-14 text-center shadow-[0_22px_60px_rgba(74,0,24,0.08)]"
        >
          {/* Inner delicate gold frame */}
          <div
            className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-[#D6A64B]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <SectionEyebrow>Google Reviews</SectionEyebrow>

            {/* Google Emblem Crest */}
            <div className="flex justify-center pt-1">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#D6A64B]/50 bg-white px-5 py-2.5 shadow-[0_8px_24px_rgba(74,0,24,0.06)]">
                <GoogleGMark className="w-5 h-5" />
                <span className="h-4 w-px bg-[#D6A64B]/40" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A0018]">
                  Verified on Google
                </span>
              </div>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4A0018] leading-tight">
              Your Love Makes Us Shine
            </h2>

            <GoldDivider />

            <p className="text-base sm:text-lg text-[#24151B]/80 leading-relaxed">
              Your feedback means everything to us. Share your experience with Varahi Fashion.
            </p>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D6A64B] to-[#E6C174] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#24151B] shadow-[0_12px_30px_rgba(214,166,75,0.34)] hover:shadow-[0_16px_38px_rgba(214,166,75,0.48)] transition-all"
              >
                <PenLine className="w-4 h-4" />
                <span>Write a Google Review</span>
              </motion.a>

              <motion.a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-[#4A0018]/30 bg-[#4A0018] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#F5E6C8] shadow-[0_12px_28px_rgba(74,0,24,0.18)] hover:bg-[#680021] hover:border-[#D6A64B] transition-all"
              >
                <Star className="w-4 h-4 text-[#D6A64B]" />
                <span>Read Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D6A64B]" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
