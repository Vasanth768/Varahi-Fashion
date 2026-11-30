import { motion } from 'framer-motion';
import { useSiteData } from '../context/SiteDataContext';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import GallerySection from '../components/GallerySection';

export default function DesignsPage() {
  const { gallery } = useSiteData();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <SeoHead routeKey="designs" />
      <PageBanner
        eyebrow="Fashion Gallery"
        title="Varahi Fashion Designer Blouse &amp; Bridal Designs"
        subtitle="Explore designer blouse collections, bridal Aari work designs, saree styling, traditional chudidar outfits, and custom tailoring crafted in Gudimangalam."
      />

      <GallerySection gallery={gallery} hideHeader />
    </motion.div>
  );
}
