import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import Navbar from './Navbar';
import Footer from './Footer';
import AppointmentModal from './AppointmentModal';

export default function SiteLayout() {
  const { settings, services } = useSiteData();
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const openAppointmentModal = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setAppointmentOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF6EF] text-[#24151B]">
      <Navbar onBookAppointment={() => openAppointmentModal('')} />

      <main className="flex-1">
        <Outlet context={{ openAppointmentModal }} />
      </main>

      <Footer settings={settings} />

      <AppointmentModal
        isOpen={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
        initialService={selectedService}
        services={services}
      />
    </div>
  );
}
