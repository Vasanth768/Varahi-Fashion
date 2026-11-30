import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, CalendarHeart } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Designs', to: '/designs' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ onBookAppointment }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled || pathname !== '/'
            ? 'bg-[#4A0018]/95 backdrop-blur-md border-b border-[#D6A64B]/30 shadow-[0_10px_35px_rgba(36,21,27,0.28)] py-2.5'
            : 'bg-gradient-to-b from-[#2B000E]/90 via-[#4A0018]/65 to-transparent py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64B] rounded-xl"
            aria-label="Varahi Fashion Home"
          >
            <BrandLogo size="sm" priority />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative text-sm font-medium tracking-[0.12em] uppercase transition-colors py-1 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64B] rounded ${
                    isActive
                      ? 'text-[#D6A64B]'
                      : 'text-[#F5E6C8]/90 hover:text-[#D6A64B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 bottom-0 h-px bg-[#D6A64B] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => onBookAppointment()}
              className="inline-flex items-center gap-2 rounded-full border border-[#D6A64B] bg-gradient-to-r from-[#D6A64B] to-[#E5BE6D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#24151B] shadow-[0_6px_20px_rgba(214,166,75,0.28)] hover:shadow-[0_10px_28px_rgba(214,166,75,0.42)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E6C8]"
            >
              <CalendarHeart className="w-4 h-4" />
              Book an Appointment
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D6A64B]/45 bg-[#4A0018]/80 text-[#F5E6C8] hover:border-[#D6A64B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#24151B]/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-[84%] max-w-sm bg-[#4A0018] border-l border-[#D6A64B]/35 px-6 pt-24 pb-10 flex flex-col justify-between shadow-2xl overflow-y-auto"
              aria-label="Mobile navigation drawer"
            >
              <div>
                <div className="mb-8 flex justify-center">
                  <BrandLogo size="lg" />
                </div>

                <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx + 0.06 }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.end}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between py-3.5 px-4 rounded-xl text-base font-medium tracking-[0.1em] uppercase transition-all border ${
                            isActive
                              ? 'bg-[#680021] text-[#D6A64B] border-[#D6A64B]/50'
                              : 'text-[#F5E6C8] border-transparent hover:bg-[#680021]/65 hover:text-[#D6A64B] hover:border-[#D6A64B]/30'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <span className="text-[#D6A64B]/80 text-xs">✦</span>
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#D6A64B]/25 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookAppointment();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D6A64B] to-[#E5BE6D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#24151B] shadow-lg cursor-pointer"
                >
                  <CalendarHeart className="w-4 h-4" />
                  Book an Appointment
                </button>
                <p className="text-center text-xs tracking-[0.2em] uppercase text-[#F5E6C8]/65">
                  Stitch • Style • Shine
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
