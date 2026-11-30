import { motion } from 'framer-motion';
import { DEFAULT_WHATSAPP_MESSAGE, buildWhatsAppUrl } from '../config/whatsapp';

const GOOGLE_REVIEW_URL = 'https://g.page/r/Ca74KVLwyNcaECE/review';
const WHATSAPP_URL = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

function GoogleWhiteIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21.8 10.23H12.2v3.94h5.54c-.24 1.38-1.02 2.55-2.17 3.33v2.76h3.51c2.06-1.9 3.24-4.7 3.24-8.03 0-.67-.06-1.34-.18-2zm-9.6 10.77c2.94 0 5.41-.97 7.21-2.63l-3.51-2.76c-.98.66-2.23 1.05-3.7 1.05-2.84 0-5.25-1.92-6.11-4.5H2.46v2.84A10.99 10.99 0 0 0 12.2 21zm-6.11-8.84a6.62 6.62 0 0 1 0-4.32V5H2.46a10.99 10.99 0 0 0 0 9.84l3.63-2.68zM12.2 5.34c1.6 0 3.04.55 4.17 1.63l3.12-3.12C17.6 2.09 15.13 1 12.2 1 7.91 1 4.19 3.46 2.46 7.01l3.63 2.83c.86-2.58 3.27-4.5 6.11-4.5z" />
    </svg>
  );
}

function WhatsAppIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.77.46 3.49 1.34 5.01L2 22l5.13-1.34A9.96 9.96 0 0 0 12.04 22c5.52 0 10-4.48 10-10S17.56 2 12.04 2zm5.82 14.12c-.24.68-1.42 1.31-1.96 1.39-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.22-4.97-4.42-.15-.2-1.19-1.58-1.19-3.02 0-1.44.75-2.14 1.02-2.43.27-.29.59-.37.78-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.38 1.47.29.15.46.12.63-.08.17-.2.73-.85.92-1.15.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export default function FloatingActionButtons() {
  return (
    <div
      className="fixed z-40 flex flex-col items-end gap-3.5"
      style={{
        right: 'max(1rem, env(safe-area-inset-right))',
        bottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      aria-label="Quick contact and review actions"
    >
      {/* Floating Google Review Button */}
      <div className="group relative flex items-center">
        <span
          role="tooltip"
          className="pointer-events-none hidden sm:inline-flex mr-3 rounded-full border border-[#D6A64B]/60 bg-[#4A0018] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5E6C8] shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 whitespace-nowrap"
        >
          Review on Google
        </span>

        <motion.a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Review Varahi Fashion on Google"
          title="Write or Read Google Reviews"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#0D9488] text-white flex items-center justify-center ring-2 ring-[#D6A64B]/55 shadow-[0_10px_28px_rgba(29,78,216,0.38)] hover:shadow-[0_14px_34px_rgba(214,166,75,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D6A64B] transition-shadow"
        >
          <GoogleWhiteIcon className="w-6 h-6 sm:w-7 sm:h-7" />
        </motion.a>
      </div>

      {/* Floating WhatsApp Button */}
      <div className="group relative flex items-center">
        <span
          role="tooltip"
          className="pointer-events-none hidden sm:inline-flex mr-3 rounded-full border border-[#D6A64B]/60 bg-[#4A0018] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5E6C8] shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 whitespace-nowrap"
        >
          WhatsApp Enquiry
        </span>

        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Varahi Fashion on WhatsApp"
          title="WhatsApp Enquiry"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#25D366] to-[#16A34A] text-white flex items-center justify-center ring-2 ring-[#D6A64B]/55 shadow-[0_10px_28px_rgba(22,163,74,0.38)] hover:shadow-[0_14px_34px_rgba(214,166,75,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D6A64B] transition-shadow"
        >
          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
        </motion.a>
      </div>
    </div>
  );
}
