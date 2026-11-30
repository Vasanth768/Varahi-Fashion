import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  CalendarHeart,
  ExternalLink,
} from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../config/whatsapp';
import { GOOGLE_REVIEW_URL, GOOGLE_MAPS_GUDIMANGALAM_URL } from '../config/seo';
import { GoldDivider, SectionEyebrow } from './GoldOrnament';

export default function ContactSection({ settings, onBookAppointment, hideHeader = false }) {
  const whatsappHref = buildWhatsAppUrl(settings.whatsapp_message);
  const CardHeading = hideHeader ? 'h2' : 'h3';

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#FBF6EF] to-[#F5E6C8]/45"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {!hideHeader && (
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 sm:mb-16">
            <SectionEyebrow>Visit & Enquire</SectionEyebrow>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4A0018]">
              Begin Your Bespoke Fitting
            </h2>
            <GoldDivider />
            <p className="text-sm sm:text-base text-[#24151B]/75 leading-relaxed">
              Reach out for designer blouse consultations, bridal trousseau schedules, or custom stitching enquiries.
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Contact Details & Prominent WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 rounded-3xl bg-[#4A0018] text-[#FBF6EF] p-7 sm:p-10 border border-[#D6A64B]/40 shadow-[0_24px_60px_rgba(74,0,24,0.2)] flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#D6A64B] font-semibold">
                  {settings.shop_name} Boutique
                </p>
                <CardHeading className="font-editorial text-3xl sm:text-4xl font-semibold mt-1">
                  Personalised Consultations
                </CardHeading>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-2xl bg-[#3B0013]/70 border border-[#D6A64B]/20 p-4">
                  <span className="w-10 h-10 rounded-full bg-[#680021] border border-[#D6A64B]/45 text-[#D6A64B] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D6A64B] font-semibold">
                      Boutique Phone
                    </p>
                    <p className="text-sm sm:text-base text-[#F5E6C8] mt-0.5">
                      {settings.phone_display}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl bg-[#3B0013]/70 border border-[#D6A64B]/20 p-4">
                  <span className="w-10 h-10 rounded-full bg-[#680021] border border-[#D6A64B]/45 text-[#D6A64B] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D6A64B] font-semibold">
                      WhatsApp Studio Desk
                    </p>
                    <p className="text-sm sm:text-base text-[#F5E6C8] mt-0.5">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl bg-[#3B0013]/70 border border-[#D6A64B]/20 p-4">
                  <span className="w-10 h-10 rounded-full bg-[#680021] border border-[#D6A64B]/45 text-[#D6A64B] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D6A64B] font-semibold">
                      Boutique Address
                    </p>
                    <p className="text-sm sm:text-base text-[#F5E6C8] mt-0.5 leading-relaxed">
                      {settings.shop_address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl bg-[#3B0013]/70 border border-[#D6A64B]/20 p-4">
                  <span className="w-10 h-10 rounded-full bg-[#680021] border border-[#D6A64B]/45 text-[#D6A64B] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D6A64B] font-semibold">
                      Business Hours
                    </p>
                    <p className="text-sm sm:text-base text-[#F5E6C8] mt-0.5">
                      {settings.business_hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Prominent WhatsApp & Appointment Actions */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D6A64B] to-[#E6C174] px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#24151B] shadow-[0_10px_28px_rgba(214,166,75,0.35)] hover:brightness-105 hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>

              <button
                type="button"
                onClick={() => onBookAppointment()}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#F5E6C8]/50 bg-[#680021]/75 px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F5E6C8] hover:border-[#D6A64B] hover:bg-[#680021] transition-all cursor-pointer"
              >
                <CalendarHeart className="w-4 h-4 text-[#D6A64B]" />
                Book Appointment
              </button>
            </div>
          </motion.div>

          {/* Right Google Maps Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#D6A64B]/40 bg-white shadow-[0_20px_50px_rgba(74,0,24,0.09)] flex flex-col"
          >
            {settings.maps_embed_url ? (
              <iframe
                title="Varahi Fashion Boutique Map"
                src={settings.maps_embed_url}
                className="w-full h-full min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex-1 min-h-[380px] p-8 sm:p-10 bg-gradient-to-br from-[#FBF6EF] via-[#F5E6C8]/55 to-[#FBF6EF] flex flex-col items-center justify-center text-center relative">
                <div
                  className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-[#D6A64B]/45"
                  aria-hidden="true"
                />
                <div className="relative z-10 max-w-md space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#4A0018] border border-[#D6A64B] text-[#D6A64B] flex items-center justify-center shadow-lg">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#680021] font-semibold">
                    Gudimangalam Studio Directions
                  </p>
                  <CardHeading className="font-editorial text-3xl font-semibold text-[#4A0018]">
                    Find Varahi Fashion Studio
                  </CardHeading>
                  <p className="text-sm text-[#24151B]/75 leading-relaxed">
                    {settings.maps_placeholder_note}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={GOOGLE_MAPS_GUDIMANGALAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#4A0018]/30 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#4A0018] hover:border-[#4A0018] transition-colors"
                    >
                      Open in Google Maps
                      <ExternalLink className="w-3.5 h-3.5 text-[#D6A64B]" />
                    </a>
                    <a
                      href={GOOGLE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D6A64B]/60 bg-[#4A0018] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5E6C8] hover:bg-[#680021] transition-colors"
                    >
                      Google Reviews
                      <ExternalLink className="w-3.5 h-3.5 text-[#D6A64B]" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
