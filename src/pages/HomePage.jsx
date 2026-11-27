import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSiteData } from '../context/SiteDataContext';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import BrandStorySection from '../components/BrandStorySection';
import ServicesSection from '../components/ServicesSection';
import GallerySection from '../components/GallerySection';
import WhyChooseSection from '../components/WhyChooseSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import AppointmentModal from '../components/AppointmentModal';

export default function HomePage() {
  const { settings, services, gallery, testimonials } = useSiteData();
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const openAppointmentModal = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setAppointmentOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#FBF6EF] text-[#24151B]"
    >
      <Navbar onBookAppointment={() => openAppointmentModal('')} />

      <main>
        <HeroSection
          settings={settings}
          onBookAppointment={() => openAppointmentModal('')}
        />
        <BrandStorySection settings={settings} />
        <ServicesSection
          services={services}
          onEnquireService={(title) => openAppointmentModal(title)}
        />
        <GallerySection gallery={gallery} settings={settings} />
        <WhyChooseSection />
        <TestimonialsSection testimonials={testimonials} />
        <ContactSection
          settings={settings}
          onBookAppointment={() => openAppointmentModal('')}
        />
      </main>

      <Footer settings={settings} />

      <AppointmentModal
        isOpen={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
        initialService={selectedService}
        services={services}
        settings={settings}
      />
    </motion.div>
  );
}
