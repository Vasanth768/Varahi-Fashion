import { Link, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarHeart } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import BrandStorySection from '../components/BrandStorySection';
import WhyChooseSection from '../components/WhyChooseSection';

export default function AboutPage() {
  const { settings } = useSiteData();
  const { openAppointmentModal } = useOutletContext();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <SeoHead routeKey="about" />
      <PageBanner
        eyebrow="About Varahi Fashion"
        title="About Varahi Fashion — Gudimangalam Tailoring Boutique"
        subtitle={settings.shop_description}
      />

      <BrandStorySection settings={settings} />
      <WhyChooseSection />

      <section className="py-14 sm:py-16 bg-[#FBF6EF] border-t border-[#D6A64B]/25">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#4A0018]">
            Experience Bespoke Tailoring in Person
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/designs"
              className="inline-flex items-center gap-2 rounded-full border border-[#4A0018]/30 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0018] hover:bg-[#4A0018] hover:text-[#F5E6C8] transition-all"
            >
              Explore Our Designs
              <ArrowRight className="w-4 h-4 text-[#D6A64B]" />
            </Link>
            <button
              type="button"
              onClick={() => openAppointmentModal('')}
              className="inline-flex items-center gap-2 rounded-full bg-[#4A0018] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E6C8] border border-[#D6A64B]/55 hover:bg-[#680021] transition-all cursor-pointer"
            >
              <CalendarHeart className="w-4 h-4 text-[#D6A64B]" />
              Book an Appointment
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
