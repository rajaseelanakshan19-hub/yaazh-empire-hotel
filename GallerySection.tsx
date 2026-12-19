import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GalleryItem } from '../data/hotelData';
import { FallbackImage, HeritageDivider } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

interface GallerySectionProps {
  items: GalleryItem[];
  t: TranslationPack['gallery'];
}

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Architecture',
  'Suites',
  'Dining',
  'Grounds',
];

export function GallerySection({ items, t }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-[#F4ECE1] dark:bg-[#1B100A] text-[#24150E] dark:text-[#FAF6F0] border-t border-[#24150E]/8 dark:border-[#C89D54]/15 transition-colors duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs tracking-[0.22em] uppercase text-[#9D7635] dark:text-[#E2C382] font-semibold mb-3">
            {t.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24150E] dark:text-[#FAF6F0] [text-wrap:balance]">
            {t.title}
          </h2>
          <HeritageDivider tone="dark" className="my-5" />
          <p className="text-[15px] sm:text-base text-[#563C2E] dark:text-[#E7D8C5]/80 leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase rounded-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08] shadow-sm'
                    : 'bg-[#FFFFFF]/70 dark:bg-[#24150E] text-[#4B3427] dark:text-[#E7D8C5]/80 hover:bg-[#FFFFFF] dark:hover:bg-[#311C12] hover:text-[#24150E] dark:hover:text-[#FAF6F0] border border-[#24150E]/10 dark:border-[#C89D54]/20'
                }`}
              >
                {category === 'All' ? t.all : category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Masonry-Inspired Editorial Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5"
        >
          {filteredItems.map((item, idx) => {
            const colSpanClass =
              item.span === 'wide'
                ? 'lg:col-span-7'
                : item.span === 'tall'
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4';

            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-sm bg-[#24150E] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] h-[280px] sm:h-[320px] ${colSpanClass}`}
              >
                <FallbackImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  containerClassName="w-full h-full"
                  fallbackTitle={item.title}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#170D08]/85 via-[#170D08]/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-[#170D08]/60 backdrop-blur-sm border border-[#E2C382]/30 flex items-center justify-center text-[#E2C382] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#E2C382] font-medium">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF6F0] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#FAF6F0]/80 mt-1 line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-[#120A06]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={filteredItems[lightboxIndex].title}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close gallery viewer"
              className="absolute top-5 right-5 w-11 h-11 rounded-sm border border-[#E2C382]/30 text-[#FAF6F0] hover:text-[#E2C382] hover:border-[#E2C382] flex items-center justify-center transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photograph"
              className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm border border-[#E2C382]/30 text-[#FAF6F0] hover:text-[#E2C382] hover:border-[#E2C382] items-center justify-center transition-colors cursor-pointer z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photograph"
              className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm border border-[#E2C382]/30 text-[#FAF6F0] hover:text-[#E2C382] hover:border-[#E2C382] items-center justify-center transition-colors cursor-pointer z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={filteredItems[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center"
            >
              <div className="relative w-full max-h-[72vh] overflow-hidden rounded-sm border border-[#C89D54]/25 bg-[#1A0F0A]">
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[72vh] object-contain mx-auto"
                />
              </div>
              <div className="mt-5 text-center max-w-2xl">
                <p className="text-xs uppercase tracking-[0.2em] text-[#E2C382]">
                  {filteredItems[lightboxIndex].category} · {lightboxIndex + 1} / {filteredItems.length}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF6F0] mt-1">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="text-sm text-[#FAF6F0]/80 mt-1.5">
                  {filteredItems[lightboxIndex].caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
