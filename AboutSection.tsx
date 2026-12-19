import { motion } from 'motion/react';
import { FallbackImage, HeritageDivider } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

interface AboutSectionProps {
  aboutImage: string;
  t: TranslationPack['about'];
}

export function AboutSection({ aboutImage, t }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#FAF6F0] dark:bg-[#170D08] text-[#24150E] dark:text-[#FAF6F0] overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Architectural Imagery */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex flex-col"
          >
            <div className="relative overflow-hidden rounded-sm shadow-[0_24px_60px_-15px_rgba(36,21,14,0.22)] flex-1 aspect-[4/3] lg:aspect-auto lg:min-h-[520px] group">
              <FallbackImage
                src={aboutImage}
                alt="Hand-carved rosewood columns and sunlit courtyard lounge at Yaazh Empire Hotel"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                containerClassName="w-full h-full min-h-[360px]"
                fallbackTitle="Yaazh Empire Heritage Courtyard"
              />
              {/* Subtle Gold Corner Frame Accent */}
              <div
                className="absolute inset-4 border border-[#E2C382]/35 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Right Column: Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs tracking-[0.22em] uppercase text-[#9D7635] dark:text-[#E2C382] font-semibold mb-3">
              {t.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#24150E] dark:text-[#FAF6F0] leading-[1.16] [text-wrap:balance]">
              {t.title}
            </h2>

            <div className="my-5 flex justify-start">
              <HeritageDivider tone="dark" className="justify-start" />
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-[1.78] text-[#4B3427] dark:text-[#E7D8C5]/85">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>

            {/* Clean Unboxed Key Attributes Strip */}
            <div className="mt-10 pt-8 border-t border-[#24150E]/12 dark:border-[#C89D54]/20 grid grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#24150E] dark:text-[#E2C382] tabular-nums">
                  24
                </p>
                <p className="text-xs tracking-wide text-[#6E5343] dark:text-[#E7D8C5]/75 mt-1">
                  {t.stat1Label}
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#24150E] dark:text-[#E2C382] tabular-nums">
                  5-Star
                </p>
                <p className="text-xs tracking-wide text-[#6E5343] dark:text-[#E7D8C5]/75 mt-1">
                  {t.stat2Label}
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#24150E] dark:text-[#E2C382] tabular-nums">
                  5 Min
                </p>
                <p className="text-xs tracking-wide text-[#6E5343] dark:text-[#E7D8C5]/75 mt-1">
                  {t.stat3Label}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
