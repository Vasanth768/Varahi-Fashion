import { motion } from 'framer-motion';
import { useSiteData } from '../context/SiteDataContext';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import ServicesSection from '../components/ServicesSection';

export default function ServicesPage() {
  const { services } = useSiteData();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <SeoHead routeKey="services" />
      <PageBanner
        eyebrow="Bespoke Craftsmanship"
        title="Varahi Fashion Blouse Stitching &amp; Tailoring Services"
        subtitle="Transparent boutique tailoring prices in Gudimangalam for normal and lining blouses, Petten blouses, chudithar sets, maxi dresses, Pattu Pavadai Sattai, Aari work, embroidery, saree pre-pleating, and alterations."
      />

      <ServicesSection services={services} hideHeader />
    </motion.div>
  );
}
