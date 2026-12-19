import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HeritageDivider } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

interface CtaBannerProps {
  backgroundImage: string;
  onBookStay: () => void;
  t: TranslationPack['cta'];
}

export function CtaBanner({ backgroundImage, onBookStay, t }: CtaBannerProps) {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[#170D08] text-[#FAF6F0]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 scale-105"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#170D08]/95 via-[#24150E]/82 to-[#170D08]/95"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto px-6 sm:px-8 text-center"
      >
        <p className="text-xs tracking-[0.24em] uppercase text-[#E2C382] font-semibold mb-4">
          {t.kicker}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-[0.03em] text-[#FAF6F0] [text-wrap:balance]">
          {t.heading}
        </h2>

        <HeritageDivider tone="light" className="my-6" />

        <p className="font-serif italic text-xl sm:text-2xl text-[#FAF6F0]/88 max-w-2xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>

        <div className="mt-10">
          <button
            type="button"
            onClick={onBookStay}
            className="inline-flex items-center justify-center gap-2 px-9 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm shadow-[0_12px_36px_rgba(200,157,84,0.32)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          >
            {t.button}
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
