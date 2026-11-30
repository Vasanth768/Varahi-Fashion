import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSiteData } from '../context/SiteDataContext';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  const { settings } = useSiteData();
  const { openAppointmentModal } = useOutletContext();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <SeoHead routeKey="contact" />
      <PageBanner
        eyebrow="Visit & Enquire"
        title="Contact Varahi Fashion — Tailoring Shop in Gudimangalam"
        subtitle="Reach Varahi Fashion in Gudimangalam on WhatsApp (+91 63836 06847) for designer blouse stitching, bridal tailoring, Aari embroidery, and appointments."
      />

      <ContactSection
        settings={settings}
        onBookAppointment={() => openAppointmentModal('')}
        hideHeader
      />
    </motion.div>
  );
}
