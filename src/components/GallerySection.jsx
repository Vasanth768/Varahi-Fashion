import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/defaultSiteData';
import { buildWhatsAppUrl } from '../config/whatsapp';
import { getImageDimensions } from '../config/seo';
import { GoldDivider, SectionEyebrow } from './GoldOrnament';

export default function GallerySection({ gallery, hideHeader = false }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const activeGallery = gallery.filter((item) => item.is_active !== false);

  const filteredItems =
    selectedCategory === 'All'
      ? activeGallery
      : activeGallery.filter((item) => item.category === selectedCategory);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  const handleNext = useCallback(() => {
    if (!filteredItems.length) return;
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (!filteredItems.length) return;
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, handleNext, handlePrev]);

  return (
    <section id="designs" className="relative py-16 sm:py-24 bg-[#FBF6EF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {!hideHeader && (
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-10 sm:mb-12">
            <SectionEyebrow>Fashion Gallery</SectionEyebrow>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4A0018]">
              Our Designs & Couture Inspiration
            </h2>
            <GoldDivider />
            <p className="text-sm sm:text-base text-[#24151B]/75 leading-relaxed">
              Explore bridal blouses, designer sleeves, saree styling, traditional chudidars, and delicate aari embroidery curated for your wardrobe.
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12"
          role="tablist"
          aria-label="Filter gallery by design category"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`relative isolate rounded-full px-4 py-2 text-xs font-semibold tracking-wider border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64B] ${
                  isSelected
                    ? 'bg-[#4A0018] text-[#F5E6C8] border-[#D6A64B] shadow-[0_8px_22px_rgba(74,0,24,0.24)] hover:bg-[#680021] hover:text-[#FBF6EF]'
                    : 'bg-white/90 text-[#4A0018] border-[#D6A64B]/40 hover:bg-[#F5E6C8]/65 hover:border-[#D6A64B] hover:text-[#4A0018]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="galleryCategoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#4A0018] z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Masonry / Asymmetric Layout */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const aspectClass =
                item.aspect === 'landscape'
                  ? 'aspect-[4/3]'
                  : item.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[3/4]';
              const dims = getImageDimensions(item.image_url);
              const ItemHeading = hideHeader ? 'h2' : 'h3';

              return (
                <motion.figure
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-[#4A0018] border border-[#D6A64B]/35 shadow-[0_14px_38px_rgba(74,0,24,0.1)] hover:shadow-[0_22px_50px_rgba(74,0,24,0.2)] transition-shadow duration-500"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative block w-full ${aspectClass} overflow-hidden text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64B]`}
                    aria-label={`Open ${item.title} in lightbox`}
                  >
                    <img
                      src={item.image_url}
                      alt={`${item.title} — ${item.category} at Varahi Fashion Gudimangalam`}
                      width={dims.width}
                      height={dims.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#24000C]/90 via-[#4A0018]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                    <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#4A0018]/80 border border-[#D6A64B]/55 text-[#F5E6C8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                      <Expand className="w-4 h-4" />
                    </span>

                    <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#FBF6EF]">
                      <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-[#D6A64B] font-semibold mb-1">
                        {item.category}
                      </span>
                      <ItemHeading className="font-editorial text-xl sm:text-2xl font-semibold leading-snug">
                        {item.title}
                      </ItemHeading>
                      <p className="mt-1 text-xs text-[#F5E6C8]/80 line-clamp-2">
                        {item.caption}
                      </p>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 rounded-2xl border border-dashed border-[#D6A64B]/40 bg-white/50">
            <p className="font-editorial text-2xl text-[#4A0018]">
              No designs in this category yet.
            </p>
            <p className="text-sm text-[#24151B]/70 mt-1">
              Add photos from the Admin dashboard or view all designs.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#1B060D]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[#4A0018] border border-[#D6A64B]/45 shadow-2xl grid md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#24151B]/75 border border-[#D6A64B]/50 text-[#F5E6C8] hover:bg-[#680021] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:col-span-7 relative bg-[#24000C] flex items-center justify-center max-h-[65vh] md:max-h-[82vh]">
                <img
                  src={activeItem.image_url}
                  alt={activeItem.title}
                  className="w-full h-full object-contain max-h-[65vh] md:max-h-[82vh]"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous design"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#24151B]/75 border border-[#D6A64B]/45 text-[#F5E6C8] hover:border-[#D6A64B] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next design"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#24151B]/75 border border-[#D6A64B]/45 text-[#F5E6C8] hover:border-[#D6A64B] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-[#FBF6EF] bg-gradient-to-b from-[#4A0018] to-[#360011]">
                <div className="space-y-4 pt-2">
                  <span className="inline-block rounded-full border border-[#D6A64B]/50 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#D6A64B]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#F5E6C8]/88">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="pt-8 space-y-4 border-t border-[#D6A64B]/25">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Varahi Fashion! I love the "${activeItem.title}" (${activeItem.category}) design in your gallery and would like to enquire about custom stitching.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D6A64B] to-[#E5BE6D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#24151B] shadow-lg hover:brightness-105 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enquire About This Look
                  </a>
                  <p className="text-center text-xs text-[#F5E6C8]/60">
                    {activeIndex + 1} of {filteredItems.length} • Use arrow keys or Esc
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
