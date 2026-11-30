import { motion } from 'framer-motion';
import {
  Scissors,
  Crown,
  Ruler,
  Sparkles,
  Gem,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { GoldDivider, SectionEyebrow } from './GoldOrnament';
import { getImageDimensions } from '../config/seo';
import { buildWhatsAppUrl } from '../config/whatsapp';

const ICON_MAP = {
  Scissors,
  Crown,
  Ruler,
  Sparkles,
  Gem,
  CheckCircle2,
};

function formatServiceEnquiryMessage(service) {
  const priceText = service.secondary_price_label
    ? `${service.price_label} | ${service.secondary_price_label}`
    : service.price_label;
  return `Hi Varahi Fashion, I would like to enquire about ${service.title} (${priceText}).`;
}

export default function ServicesSection({ services, hideHeader = false }) {
  const activeServices = services.filter((s) => s.is_active !== false);

  return (
    <section
      id="services"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#F5E6C8]/38 via-[#FBF6EF] to-[#FBF6EF]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {!hideHeader && (
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 sm:mb-16">
            <SectionEyebrow>Bespoke Craftsmanship</SectionEyebrow>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4A0018]">
              Our Tailoring &amp; Boutique Services
            </h2>
            <GoldDivider />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {activeServices.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon_name] || Sparkles;
            const dims = getImageDimensions(service.image_url);
            const CardHeading = hideHeader ? 'h2' : 'h3';
            const whatsappHref = buildWhatsAppUrl(formatServiceEnquiryMessage(service));

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-[#D6A64B]/35 shadow-[0_14px_38px_rgba(74,0,24,0.06)] hover:shadow-[0_24px_55px_rgba(74,0,24,0.14)] hover:border-[#D6A64B] transition-all duration-500"
              >
                {/* Unique Service Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#4A0018]">
                  <img
                    src={service.image_url}
                    alt={`${service.title} — Varahi Fashion Gudimangalam`}
                    width={dims.width}
                    height={dims.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24151B]/55 via-transparent to-transparent" />

                  {/* Icon Medallion */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#4A0018]/90 border border-[#D6A64B]/60 text-[#D6A64B] flex items-center justify-center shadow-md backdrop-blur-sm">
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex-1 flex flex-col justify-between p-6 space-y-5">
                  <div className="space-y-3">
                    <CardHeading className="font-editorial text-2xl font-semibold text-[#4A0018] group-hover:text-[#680021] transition-colors leading-snug">
                      {service.title}
                    </CardHeading>

                    {/* Prominent Price Display */}
                    <div className="rounded-xl bg-[#FBF6EF] border border-[#D6A64B]/45 px-4 py-3 space-y-1">
                      <p className="text-sm sm:text-base font-semibold text-[#4A0018] leading-snug">
                        {service.price_label}
                      </p>
                      {service.secondary_price_label && (
                        <p className="text-xs sm:text-sm font-medium text-[#680021] leading-snug pt-1 border-t border-[#D6A64B]/25">
                          {service.secondary_price_label}
                        </p>
                      )}
                      {service.description && !service.secondary_price_label && (
                        <p className="text-xs text-[#24151B]/75 leading-relaxed pt-1">
                          {service.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about ${service.title} on WhatsApp`}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4A0018] to-[#680021] border border-[#D6A64B]/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E6C8] shadow-sm hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <MessageCircle className="w-4 h-4 text-[#D6A64B]" />
                      <span>Enquire on WhatsApp</span>
                    </a>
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
