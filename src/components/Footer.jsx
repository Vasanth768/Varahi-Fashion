import { Link } from 'react-router-dom';
import { LockKeyhole, MessageCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { buildWhatsAppUrl } from '../data/defaultSiteData';

export default function Footer({ settings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2D000E] text-[#F5E6C8] border-t border-[#D6A64B]/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid md:grid-cols-12 gap-10 items-start">
          {/* Official Logo & Brand Intro */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="lg" />
            <p className="text-sm text-[#F5E6C8]/75 leading-relaxed max-w-sm">
              {settings.shop_description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A64B]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Our Atelier', href: '#about' },
                { label: 'Boutique Services', href: '#services' },
                { label: 'Design Gallery', href: '#designs' },
                { label: 'Book Appointment', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F5E6C8]/80 hover:text-[#D6A64B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6A64B]">
              Boutique Studio
            </h3>
            <p className="text-sm text-[#F5E6C8]/80 leading-relaxed">
              {settings.shop_address}
            </p>
            <p className="text-sm text-[#F5E6C8]/80">{settings.phone_display}</p>
            <p className="text-xs text-[#F5E6C8]/65">{settings.business_hours}</p>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(settings.whatsapp_number, settings.whatsapp_message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6A64B]/55 bg-[#4A0018] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5E6C8] hover:border-[#D6A64B] transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D6A64B]" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#D6A64B]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5E6C8]/60">
          <p>
            © {year} {settings.shop_name}. All rights reserved. {settings.tagline}.
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-[#F5E6C8]/70 hover:text-[#D6A64B] transition-colors"
          >
            <LockKeyhole className="w-3.5 h-3.5" />
            Owner Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
