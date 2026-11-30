import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarHeart, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/whatsapp';
import { useSiteData } from '../context/SiteDataContext';

export default function AppointmentModal({
  isOpen,
  onClose,
  initialService = '',
  services = [],
}) {
  const { submitAppointmentEnquiry } = useSiteData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    initialService || services[0]?.title || 'Normal Blouse'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const lines = [
      `Hello Varahi Fashion! I would like to book an appointment.`,
      `• Name: ${name || 'Not specified'}`,
      `• Contact: ${phone || 'Not specified'}`,
      `• Service: ${service}`,
      preferredDate ? `• Preferred Date: ${preferredDate}` : null,
      notes ? `• Design / Fabric Notes: ${notes}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');

    try {
      await submitAppointmentEnquiry({
        customer_name: name,
        customer_phone: phone,
        service_name: service,
        preferred_date: preferredDate,
        notes,
      });
    } catch {
      // WhatsApp enquiry remains primary even if backend table isn't seeded yet
    }

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#1B060D]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl overflow-hidden bg-[#FBF6EF] border border-[#D6A64B]/55 shadow-2xl"
          >
            <div className="bg-[#4A0018] px-6 py-5 text-[#FBF6EF] flex items-center justify-between border-b border-[#D6A64B]/30">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#680021] border border-[#D6A64B]/50 text-[#D6A64B] flex items-center justify-center">
                  <CalendarHeart className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#D6A64B]">
                    Varahi Fashion Atelier
                  </p>
                  <h2 id="appointment-modal-title" className="font-editorial text-2xl font-semibold">
                    Book an Appointment
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close appointment dialog"
                className="w-9 h-9 rounded-full text-[#F5E6C8] hover:bg-[#680021] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
              <p className="text-xs sm:text-sm text-[#24151B]/75 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D6A64B] shrink-0" />
                Share your tailoring preferences to launch a pre-filled WhatsApp appointment chat.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya"
                    className="w-full rounded-xl border border-[#D6A64B]/40 bg-white px-3.5 py-2.5 text-sm text-[#24151B] focus:outline-none focus:border-[#4A0018]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full rounded-xl border border-[#D6A64B]/40 bg-white px-3.5 py-2.5 text-sm text-[#24151B] focus:outline-none focus:border-[#4A0018]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1.5">
                    Service Needed
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-[#D6A64B]/40 bg-white px-3.5 py-2.5 text-sm text-[#24151B] focus:outline-none focus:border-[#4A0018]"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1.5">
                    Preferred Visit Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-[#D6A64B]/40 bg-white px-3.5 py-2.5 text-sm text-[#24151B] focus:outline-none focus:border-[#4A0018]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1.5">
                  Fabric / Occasion Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share saree colour, bridal date, neckline preference, or embroidery ideas..."
                  className="w-full rounded-xl border border-[#D6A64B]/40 bg-white px-3.5 py-2.5 text-sm text-[#24151B] focus:outline-none focus:border-[#4A0018]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4A0018] to-[#680021] border border-[#D6A64B]/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E6C8] shadow-lg hover:brightness-110 transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#D6A64B]" />
                Send Appointment on WhatsApp
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
