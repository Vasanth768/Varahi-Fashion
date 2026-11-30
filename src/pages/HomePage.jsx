import { Link, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarHeart, MessageCircle, Sparkles } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { getImageDimensions } from '../config/seo';
import { buildWhatsAppUrl } from '../config/whatsapp';
import SeoHead from '../components/SeoHead';
import HeroSection from '../components/HeroSection';
import GoogleReviewsSection from '../components/GoogleReviewsSection';
import { GoldDivider, SectionEyebrow } from '../components/GoldOrnament';

export default function HomePage() {
  const { settings, services, gallery, testimonials } = useSiteData();
  const { openAppointmentModal } = useOutletContext();

  const featuredServices = services.filter((s) => s.is_active !== false).slice(0, 3);
  const featuredDesigns = gallery.filter((g) => g.is_active !== false).slice(0, 3);
  const approvedReviews = testimonials.filter((t) => t.is_approved === true && !t.is_sample);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <SeoHead routeKey="home" />
      <HeroSection
        settings={settings}
        onBookAppointment={() => openAppointmentModal('')}
      />

      {/* Concise Home Introduction */}
      <section className="py-16 sm:py-24 bg-[#FBF6EF]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <SectionEyebrow>Welcome to Varahi Fashion</SectionEyebrow>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#4A0018] leading-tight">
            {settings.story_heading}
          </h2>
          <GoldDivider />
          <p className="text-base sm:text-lg text-[#24151B]/80 leading-relaxed max-w-3xl mx-auto">
            {settings.shop_description} Located in{' '}
            <strong className="font-semibold text-[#4A0018]">Gudimangalam</strong>, Varahi Fashion specialises in designer blouse stitching, bridal blouse tailoring, Aari work, embroidery blouses, chudithar and maxi dress stitching, Pattu Pavadai Sattai, saree pre-pleating, and garment alterations.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#4A0018]/30 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0018] hover:border-[#4A0018] hover:bg-[#4A0018] hover:text-[#F5E6C8] transition-all"
            >
              Read Our Story
              <ArrowRight className="w-4 h-4 text-[#D6A64B]" />
            </Link>
            <button
              type="button"
              onClick={() => openAppointmentModal('')}
              className="inline-flex items-center gap-2 rounded-full bg-[#4A0018] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E6C8] border border-[#D6A64B]/50 hover:bg-[#680021] transition-all cursor-pointer"
            >
              <CalendarHeart className="w-4 h-4 text-[#D6A64B]" />
              Book a Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Featured Services & Designs Teaser */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#F5E6C8]/35 to-[#FBF6EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
          {/* Featured Services Preview */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D6A64B]/30 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#680021]">
                  Signature Craft
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#4A0018] mt-1">
                  Featured Tailoring Services
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4A0018] hover:text-[#680021]"
              >
                View All Services
                <ArrowRight className="w-4 h-4 text-[#D6A64B]" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredServices.map((service) => {
                const dims = getImageDimensions(service.image_url);
                return (
                <article
                  key={service.id}
                  className="group rounded-2xl overflow-hidden bg-white border border-[#D6A64B]/30 shadow-[0_12px_32px_rgba(74,0,24,0.06)] hover:border-[#D6A64B] transition-all flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#4A0018]">
                    <img
                      src={service.image_url}
                      alt={`${service.title} at Varahi Fashion in Gudimangalam`}
                      width={dims.width}
                      height={dims.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {service.price_label && (
                      <span className="absolute bottom-3 right-3 rounded-full bg-[#FBF6EF]/95 border border-[#D6A64B]/50 px-3 py-1 text-xs font-semibold text-[#4A0018]">
                        {service.price_label}
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-editorial text-2xl font-semibold text-[#4A0018]">
                        {service.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#680021]">
                        {service.price_label}
                      </p>
                      {service.secondary_price_label && (
                        <p className="text-xs font-medium text-[#24151B]/80">
                          {service.secondary_price_label}
                        </p>
                      )}
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Varahi Fashion, I would like to enquire about ${service.title} (${service.price_label}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0018] hover:text-[#680021]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#D6A64B]" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </article>
                );
              })}
            </div>
          </div>

          {/* Featured Designs Preview */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D6A64B]/30 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#680021]">
                  Curated Lookbook
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#4A0018] mt-1">
                  Featured Boutique Designs
                </h2>
              </div>
              <Link
                to="/designs"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4A0018] hover:text-[#680021]"
              >
                Explore Full Gallery
                <ArrowRight className="w-4 h-4 text-[#D6A64B]" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredDesigns.map((item) => {
                const dims = getImageDimensions(item.image_url);
                return (
                <Link
                  key={item.id}
                  to="/designs"
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#4A0018] border border-[#D6A64B]/35 shadow-[0_14px_38px_rgba(74,0,24,0.1)]"
                >
                  <img
                    src={item.image_url}
                    alt={`${item.title} — ${item.category} by Varahi Fashion Gudimangalam`}
                    width={dims.width}
                    height={dims.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24000C]/90 via-[#4A0018]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#FBF6EF]">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#D6A64B] font-semibold">
                      {item.category}
                    </span>
                    <h3 className="font-editorial text-2xl font-semibold mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <GoogleReviewsSection />

      {approvedReviews.length > 0 && (
        <section className="py-14 sm:py-18 bg-[#FBF6EF] border-t border-[#D6A64B]/20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
            <div className="text-center space-y-2">
              <SectionEyebrow>Client Appreciation</SectionEyebrow>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#4A0018]">
                Approved Customer Reviews
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {approvedReviews.map((review) => (
                <blockquote
                  key={review.id}
                  className="rounded-2xl border border-[#D6A64B]/35 bg-white p-6 flex flex-col justify-between shadow-sm"
                >
                  <p className="font-editorial text-xl italic text-[#24151B] leading-relaxed">
                    “{review.quote}”
                  </p>
                  <footer className="mt-4 pt-3 border-t border-[#D6A64B]/20">
                    <p className="text-sm font-semibold text-[#4A0018]">{review.author_name}</p>
                    <p className="text-xs text-[#680021]">{review.occasion}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Home Appointment CTA Banner */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-[#4A0018] via-[#680021] to-[#4A0018] text-[#FBF6EF] border-t border-[#D6A64B]/30">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#D6A64B] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Personalised Boutique Experience</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold">
            Ready to Stitch Something Unforgettable?
          </h2>
          <p className="text-sm sm:text-base text-[#F5E6C8]/85 max-w-2xl mx-auto">
            Book a private fitting session or visit Varahi Fashion in Gudimangalam for custom blouse stitching, bridal trousseaus, and bespoke tailoring.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openAppointmentModal('')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D6A64B] to-[#E6C174] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#24151B] shadow-lg hover:brightness-105 transition cursor-pointer"
            >
              <CalendarHeart className="w-4 h-4" />
              Book an Appointment
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5E6C8]/55 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#F5E6C8] hover:border-[#D6A64B] hover:bg-[#4A0018]/70 transition"
            >
              Visit Contact Page
              <ArrowRight className="w-4 h-4 text-[#D6A64B]" />
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
