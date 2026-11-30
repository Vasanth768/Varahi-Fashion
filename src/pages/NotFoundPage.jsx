import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead routeKey="notFound" />
      <PageBanner
        eyebrow="404 — Page Not Found"
        title="This Stitch Could Not Be Found"
        subtitle="The page you requested may have moved or does not exist. Explore Varahi Fashion's boutique pages below."
      />

      <section className="py-16 sm:py-24 bg-[#FBF6EF]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center space-y-8">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#4A0018] border border-[#D6A64B] text-[#D6A64B] flex items-center justify-center shadow-lg">
            <Compass className="w-7 h-7" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#4A0018] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E6C8] border border-[#D6A64B]/55 hover:bg-[#680021] transition"
            >
              <ArrowLeft className="w-4 h-4 text-[#D6A64B]" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center rounded-full border border-[#4A0018]/30 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0018] hover:border-[#4A0018] transition"
            >
              Our Services
            </Link>
            <Link
              to="/designs"
              className="inline-flex items-center rounded-full border border-[#4A0018]/30 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0018] hover:border-[#4A0018] transition"
            >
              Our Designs
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-[#4A0018]/30 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0018] hover:border-[#4A0018] transition"
            >
              Contact Gudimangalam Studio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
