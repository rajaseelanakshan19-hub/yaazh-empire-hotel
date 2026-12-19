import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { HeritageDivider } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

interface HeroSectionProps {
  heroImage: string;
  onBookStay: () => void;
  onExploreRooms: () => void;
  onDiscoverAbout: () => void;
  t: TranslationPack['hero'];
}

export function HeroSection({
  heroImage,
  onBookStay,
  onExploreRooms,
  onDiscoverAbout,
  t,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#170D08]"
    >
      {/* Background Image with Subtle Parallax & Slow Zoom */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <img
          src={heroImage}
          alt="Yaazh Empire Hotel twilight courtyard and reflecting pool in Jaffna"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover animate-hero-zoom"
        />
      </motion.div>

      {/* Dark Royal Brown Contrast Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#170D08]/82 via-[#1F120C]/58 to-[#170D08]/94 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-radial from-transparent via-[#170D08]/20 to-[#170D08]/65 pointer-events-none"
        aria-hidden="true"
      />

      {/* Centered Hero Copy */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 pt-28 pb-20 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm tracking-[0.24em] uppercase text-[#E2C382] font-medium mb-4"
        >
          {t.kicker}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-semibold text-[#FAF6F0] tracking-[0.03em] leading-[1.12] [text-wrap:balance]"
          style={{ fontSize: 'clamp(2.15rem, 4.6vw, 4.1rem)' }}
        >
          {t.heading}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="my-6"
        >
          <HeritageDivider tone="light" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif italic text-xl sm:text-2xl md:text-[27px] text-[#FAF6F0]/92 font-normal tracking-wide max-w-2xl mx-auto"
        >
          {t.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onExploreRooms}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF6F0] border border-[#E2C382]/60 bg-[#170D08]/62 backdrop-blur-sm hover:border-[#E2C382] hover:bg-[#170D08]/85 hover:text-[#E2C382] rounded-sm transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.exploreRooms}
          </button>
          <button
            type="button"
            onClick={onBookStay}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-8 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm shadow-[0_8px_28px_rgba(200,157,84,0.34)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.bookStay}
          </button>
        </motion.div>
      </motion.div>

      {/* Elegant Page Navigation Indicator */}
      <motion.button
        type="button"
        onClick={onDiscoverAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.8 }}
        aria-label="Open About Us page"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#E2C382]/80 hover:text-[#E2C382] transition-colors group cursor-pointer"
      >
        <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
          {t.discover}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
        </motion.div>
      </motion.button>
    </section>
  );
}
