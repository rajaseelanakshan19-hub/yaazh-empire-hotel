import { useState } from 'react';
import { motion } from 'motion/react';
import { Utensils, Clock, ArrowUpRight } from 'lucide-react';
import { DINING_COURSES } from '../data/hotelData';
import { FallbackImage, HeritageDivider } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

interface DiningSectionProps {
  diningImage: string;
  onReserveTable: () => void;
  t: TranslationPack['dining'];
}

export function DiningSection({ diningImage, onReserveTable, t }: DiningSectionProps) {
  const [selectedCourseId, setSelectedCourseId] = useState(DINING_COURSES[0].id);

  const activeCourse =
    DINING_COURSES.find((c) => c.id === selectedCourseId) || DINING_COURSES[0];

  return (
    <section
      id="dining"
      className="py-20 sm:py-28 bg-[#24150E] text-[#FAF6F0] relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Culinary Story & Interactive Menu Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#E2C382] font-semibold mb-3">
                {t.kicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#FAF6F0] leading-[1.12] [text-wrap:balance]">
                {t.title}
              </h2>
              <div className="my-5 flex justify-start">
                <HeritageDivider tone="light" className="justify-start" />
              </div>
              <p className="text-[15px] sm:text-base text-[#FAF6F0]/82 leading-relaxed">
                {t.subtitle}
              </p>

              {/* Dining Experience Tabs */}
              <div className="mt-8 flex flex-wrap gap-2 border-b border-[#C89D54]/20 pb-3">
                {DINING_COURSES.map((course) => {
                  const isActive = course.id === activeCourse.id;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => setSelectedCourseId(course.id)}
                      className={`px-3.5 py-2 text-xs font-semibold tracking-[0.08em] uppercase rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#C89D54] text-[#170D08]'
                          : 'text-[#FAF6F0]/75 hover:text-[#E2C382] hover:bg-[#3B2418]'
                      }`}
                    >
                      {course.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Menu Highlights */}
              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="font-serif text-2xl text-[#E2C382]">
                    {activeCourse.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#FAF6F0]/75 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#C89D54]" />
                    {activeCourse.hours}
                  </span>
                </div>
                <p className="text-sm text-[#FAF6F0]/80 leading-relaxed mb-6">
                  {activeCourse.description}
                </p>

                <div className="space-y-4 border-t border-[#C89D54]/15 pt-5">
                  {activeCourse.dishes.map((dish) => (
                    <div
                      key={dish.name}
                      className="pb-4 border-b border-[#C89D54]/12 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-lg font-semibold text-[#FAF6F0]">
                          {dish.name}
                        </h4>
                        <span className="text-[11px] tracking-[0.14em] uppercase text-[#E2C382]/85">
                          {dish.origin}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#FAF6F0]/75 mt-1 leading-relaxed">
                        {dish.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-2">
              <button
                type="button"
                onClick={onReserveTable}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <Utensils className="w-3.5 h-3.5" />
                {t.reserveTable}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Fine Dining Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative overflow-hidden rounded-sm border border-[#C89D54]/25 flex-1 aspect-[4/3] lg:aspect-auto lg:min-h-[560px] group">
              <FallbackImage
                src={diningImage}
                alt="Traditional Jaffna Tamil lagoon crab curry and crispy appam in hammered brass at Yaazh Royal Dining Room"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                containerClassName="w-full h-full min-h-[380px]"
                fallbackTitle="Yaazh Royal Dining Room"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#170D08]/80 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 right-6 border-t border-[#E2C382]/35 pt-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[#E2C382]">
                  {t.kicker}
                </p>
                <p className="font-serif italic text-xl text-[#FAF6F0] mt-1">
                  {t.bannerCaption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
