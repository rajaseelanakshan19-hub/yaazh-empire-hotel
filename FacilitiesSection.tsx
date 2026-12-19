import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Wifi,
  UtensilsCrossed,
  Snowflake,
  Bell,
  Car,
  Sparkles,
  Dumbbell,
  Waves,
  Camera,
  Plane,
  Compass,
  MapPin,
  UserCheck,
  Languages,
  X,
  ChevronLeft,
  ChevronRight,
  Clock,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import {
  HOTEL_FACILITIES,
  FacilityItem,
  AIRPORT_TRANSFER_VEHICLES,
  AIRPORT_TRANSFER_AIRPORTS,
  JAFFNA_TOUR_PLACES,
} from '../data/hotelData';
import { FallbackImage, HeritageDivider, YaazhLogo } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

const FACILITY_ICONS: Record<string, typeof Wifi> = {
  wifi: Wifi,
  restaurant: UtensilsCrossed,
  ac: Snowflake,
  'room-service': Bell,
  parking: Car,
  gym: Dumbbell,
  pool: Waves,
  events: Sparkles,
  'airport-transfer': Plane,
  'tour-guides': Compass,
};

interface FacilitiesSectionProps {
  t: TranslationPack['facilities'];
  customLogoUrl?: string | null;
  onReserveTable?: () => void;
  onBookTransfer?: () => void;
  onBookTourGuide?: (placeId?: string) => void;
}

export function FacilitiesSection({
  t,
  customLogoUrl,
  onReserveTable,
  onBookTransfer,
  onBookTourGuide,
}: FacilitiesSectionProps) {
  const [activeFacility, setActiveFacility] = useState<FacilityItem | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [tourCurrency, setTourCurrency] = useState<'BOTH' | 'USD' | 'LKR'>('BOTH');

  const openFacility = (facility: FacilityItem, initialPhoto = 0) => {
    setActiveFacility(facility);
    setActivePhotoIndex(initialPhoto);
  };

  const closeFacility = useCallback(() => {
    setActiveFacility(null);
    setActivePhotoIndex(0);
  }, []);

  const handlePrevPhoto = useCallback(() => {
    if (!activeFacility || activeFacility.photos.length <= 1) return;
    setActivePhotoIndex(
      (prev) => (prev - 1 + activeFacility.photos.length) % activeFacility.photos.length
    );
  }, [activeFacility]);

  const handleNextPhoto = useCallback(() => {
    if (!activeFacility || activeFacility.photos.length <= 1) return;
    setActivePhotoIndex((prev) => (prev + 1) % activeFacility.photos.length);
  }, [activeFacility]);

  useEffect(() => {
    if (!activeFacility) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFacility();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
      if (e.key === 'ArrowRight') handleNextPhoto();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeFacility, closeFacility, handlePrevPhoto, handleNextPhoto]);

  const currentPhoto = activeFacility?.photos[activePhotoIndex] ?? activeFacility?.photos[0];

  return (
    <section
      id="facilities"
      className="py-20 sm:py-28 bg-[#FAF6F0] dark:bg-[#140B06] text-[#24150E] dark:text-[#FAF6F0] transition-colors duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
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
          <p className="mt-2.5 text-xs uppercase tracking-[0.16em] text-[#9D7635] dark:text-[#C89D54] font-medium">
            {t.clickHint}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#24150E]/12 dark:bg-[#C89D54]/20 border border-[#24150E]/12 dark:border-[#C89D54]/20 rounded-sm overflow-hidden">
          {HOTEL_FACILITIES.map((facility, idx) => {
            const IconComponent = FACILITY_ICONS[facility.id] || Wifi;
            const previewPhoto = facility.photos[0];

            if (facility.isTourService) {
              return (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="sm:col-span-2 lg:col-span-3 bg-[#FFFFFF] dark:bg-[#1E110B] p-6 sm:p-8 lg:p-10 space-y-7"
                >
                  {/* Top Header Row */}
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#24150E]/10 dark:border-[#C89D54]/20">
                    <div className="space-y-3 max-w-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-sm border border-[#C89D54]/40 bg-[#FAF6F0] dark:bg-[#140B06] flex items-center justify-center text-[#9D7635] dark:text-[#E2C382]">
                          <IconComponent className="w-5 h-5" strokeWidth={1.5} />
                        </div>
                        <span className="font-serif text-xl text-[#C89D54]/75 dark:text-[#E2C382]/75 tabular-nums font-medium">
                          {facility.number}
                        </span>
                        <span className="text-xs uppercase tracking-[0.16em] text-[#9D7635] dark:text-[#E2C382] font-semibold">
                          · {facility.subtitle}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                        {facility.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#563C2E] dark:text-[#E7D8C5]/80">
                        {facility.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <div
                        role="group"
                        aria-label="Tour guide currency display"
                        className="inline-flex items-center gap-1 p-1 bg-[#FAF6F0] dark:bg-[#140B06] border border-[#24150E]/15 dark:border-[#C89D54]/30 rounded-sm"
                      >
                        {(['BOTH', 'USD', 'LKR'] as const).map((curr) => (
                          <button
                            key={curr}
                            type="button"
                            onClick={() => setTourCurrency(curr)}
                            className={`px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                              tourCurrency === curr
                                ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                                : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                            }`}
                          >
                            {curr === 'BOTH' ? 'USD & LKR' : curr === 'USD' ? '$ USD' : 'LKR'}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => openFacility(facility, 0)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#24150E] dark:text-[#FAF6F0] border border-[#24150E]/20 dark:border-[#C89D54]/35 hover:border-[#C89D54] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Camera className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382]" />
                        <span>{t.viewPhotos} ({facility.photos.length})</span>
                      </button>
                      {onBookTourGuide && (
                        <button
                          type="button"
                          onClick={() => onBookTourGuide(JAFFNA_TOUR_PLACES[0].id)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all cursor-pointer whitespace-nowrap"
                        >
                          <span>{t.bookTourBtn}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 6 Authentic Jaffna Landmarks & Individual Guides Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {JAFFNA_TOUR_PLACES.map((place, placeIdx) => (
                      <div
                        key={place.id}
                        className="group bg-[#FAF6F0] dark:bg-[#140B06] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_18px_40px_-15px_rgba(36,21,14,0.2)]"
                      >
                        <div>
                          <button
                            type="button"
                            onClick={() => openFacility(facility, placeIdx)}
                            aria-label={`View ${place.name} gallery`}
                            className="relative block w-full aspect-[16/10] overflow-hidden bg-[#170D08] cursor-pointer text-left"
                          >
                            <FallbackImage
                              src={place.image}
                              alt={place.name}
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              containerClassName="w-full h-full"
                              fallbackTitle={place.name}
                            />
                            <div
                              className="absolute inset-0 bg-gradient-to-t from-[#170D08]/80 via-[#170D08]/15 to-transparent pointer-events-none"
                              aria-hidden="true"
                            />
                            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-[#FAF6F0]">
                              <span className="text-[11px] uppercase tracking-[0.12em] text-[#E2C382] font-medium inline-flex items-center gap-1 truncate">
                                <MapPin className="w-3 h-3 shrink-0" />
                                <span className="truncate">{place.distanceFromHotel}</span>
                              </span>
                              <span className="text-[11px] text-[#FAF6F0]/85 tabular-nums shrink-0">
                                {place.duration}
                              </span>
                            </div>
                          </button>

                          <div className="p-5 space-y-2.5">
                            <h4 className="font-serif text-xl font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                              {place.name}
                            </h4>
                            <p className="text-xs leading-relaxed text-[#563C2E] dark:text-[#E7D8C5]/80">
                              {place.description}
                            </p>
                          </div>
                        </div>

                        {/* Individual Tourist Guide Assignment + Direct Booking */}
                        <div className="mx-5 mb-5 p-3.5 bg-[#FFFFFF] dark:bg-[#1E110B] border border-[#24150E]/10 dark:border-[#C89D54]/25 rounded-sm space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08] border border-[#C89D54]/50 flex items-center justify-center font-serif text-sm font-semibold shrink-0">
                              {place.guide.initials}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] uppercase tracking-[0.14em] text-[#9D7635] dark:text-[#E2C382] font-semibold flex items-center gap-1">
                                <UserCheck className="w-3 h-3 shrink-0" />
                                <span>Dedicated Site Guide</span>
                              </p>
                              <p className="text-sm font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                                {place.guide.name}
                              </p>
                              <p className="text-[11px] text-[#563C2E] dark:text-[#E7D8C5]/78 truncate">
                                {place.guide.title} · {place.guide.experienceYears} yrs exp
                              </p>
                            </div>
                          </div>

                          <div className="text-[11px] text-[#563C2E] dark:text-[#E7D8C5]/80 flex items-center gap-1.5">
                            <Languages className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                            <span className="truncate">{place.guide.languages.join(' · ')}</span>
                          </div>

                          <div className="pt-2.5 border-t border-[#24150E]/10 dark:border-[#C89D54]/15 flex items-center justify-between gap-2">
                            <div className="tabular-nums">
                              {tourCurrency === 'BOTH' ? (
                                <>
                                  <span className="text-sm font-semibold text-[#24150E] dark:text-[#E2C382] block leading-tight">
                                    ${place.guide.feeUsd} USD
                                  </span>
                                  <span className="text-xs font-semibold text-[#9D7635] dark:text-[#FAF6F0]/90 block leading-tight mt-0.5">
                                    LKR {place.guide.feeLkr.toLocaleString()}
                                  </span>
                                </>
                              ) : tourCurrency === 'USD' ? (
                                <>
                                  <span className="text-sm font-semibold text-[#24150E] dark:text-[#E2C382] block leading-tight">
                                    ${place.guide.feeUsd} USD
                                  </span>
                                  <span className="text-[10px] text-[#6E5343] dark:text-[#E7D8C5]/70">
                                    Guide Fee · Per Tour
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span className="text-sm font-semibold text-[#24150E] dark:text-[#E2C382] block leading-tight">
                                    LKR {place.guide.feeLkr.toLocaleString()}
                                  </span>
                                  <span className="text-[10px] text-[#6E5343] dark:text-[#E7D8C5]/70">
                                    Guide Fee · Per Tour
                                  </span>
                                </>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => onBookTourGuide?.(place.id)}
                              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] to-[#C89D54] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all cursor-pointer whitespace-nowrap"
                            >
                              <span>Book {place.guide.name.split(' ')[0]}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.button
                key={facility.id}
                type="button"
                onClick={() => openFacility(facility)}
                aria-label={`${facility.title} — ${t.viewPhotos}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.06, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group text-left bg-[#FFFFFF] dark:bg-[#1E110B] p-6 sm:p-7 transition-colors duration-300 hover:bg-[#FAF6F0] dark:hover:bg-[#26160E] flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-sm border border-[#C89D54]/40 bg-[#FAF6F0] dark:bg-[#140B06] flex items-center justify-center text-[#9D7635] dark:text-[#E2C382] transition-all duration-300 group-hover:bg-[#24150E] group-hover:text-[#E2C382] group-hover:border-[#24150E] dark:group-hover:bg-[#C89D54] dark:group-hover:text-[#170D08]">
                      <IconComponent className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    {facility.showHotelLogo ? (
                      <div className="flex items-center gap-2">
                        <YaazhLogo size="sm" customLogoUrl={customLogoUrl} />
                        <span className="font-serif text-lg text-[#C89D54]/80 tabular-nums font-medium">
                          {facility.number}
                        </span>
                      </div>
                    ) : (
                      <span className="font-serif text-xl text-[#C89D54]/65 dark:text-[#E2C382]/60 tabular-nums font-medium">
                        {facility.number}
                      </span>
                    )}
                  </div>

                  {/* Preview Photo Strip */}
                  {previewPhoto && (
                    <div className="relative aspect-[16/10] w-full mb-5 overflow-hidden rounded-sm bg-[#24150E] border border-[#24150E]/10 dark:border-[#C89D54]/20">
                      <FallbackImage
                        src={previewPhoto.url}
                        alt={previewPhoto.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        containerClassName="w-full h-full"
                        fallbackTitle={facility.title}
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#170D08]/65 via-transparent to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      {facility.showHotelLogo && (
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-[#170D08]/85 border border-[#C89D54]/50 px-2 py-1 rounded-sm">
                          <YaazhLogo size="sm" customLogoUrl={customLogoUrl} className="!w-5 !h-5" />
                          <span className="text-[10px] tracking-[0.14em] uppercase text-[#E2C382] font-semibold">
                            Amuthasurabi
                          </span>
                        </div>
                      )}
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] font-semibold text-[#FAF6F0] bg-[#170D08]/80 border border-[#C89D54]/35 px-2 py-1 rounded-sm">
                        <Camera className="w-3 h-3 text-[#E2C382]" />
                        {facility.photos.length}
                      </span>
                    </div>
                  )}

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#24150E] dark:text-[#FAF6F0] group-hover:text-[#7C5B24] dark:group-hover:text-[#E2C382] transition-colors">
                    {facility.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#563C2E] dark:text-[#E7D8C5]/78">
                    {facility.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#24150E]/10 dark:border-[#C89D54]/15 flex items-center justify-between text-xs font-semibold tracking-[0.1em] uppercase text-[#9D7635] dark:text-[#E2C382]">
                  <span className="inline-flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5" />
                    {t.viewPhotos}
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Interactive Facility Photo Showcase Modal */}
      <AnimatePresence>
        {activeFacility && currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeFacility}
            className="fixed inset-0 z-50 bg-[#120A06]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={activeFacility.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF6F0] dark:bg-[#1B100A] text-[#24150E] dark:text-[#FAF6F0] max-w-4xl w-full rounded-sm overflow-hidden shadow-2xl border border-[#C89D54]/40 my-auto max-h-[92vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="bg-[#24150E] text-[#FAF6F0] px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4 border-b border-[#C89D54]/30 shrink-0">
                <div className="flex items-center gap-3.5 min-w-0">
                  {activeFacility.showHotelLogo && (
                    <div className="shrink-0 p-1 rounded-sm border border-[#C89D54]/45 bg-[#170D08]">
                      <YaazhLogo size="md" customLogoUrl={customLogoUrl} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#E2C382] truncate">
                      {activeFacility.showHotelLogo
                        ? t.amuthasurabiBrand
                        : activeFacility.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF6F0] truncate">
                      {activeFacility.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeFacility}
                  aria-label={t.closeBtn}
                  className="w-10 h-10 rounded-sm border border-[#C89D54]/30 text-[#FAF6F0]/80 hover:text-[#E2C382] hover:border-[#E2C382] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
                {/* Large Photo Showcase Stage */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#170D08] border border-[#C89D54]/30">
                  <FallbackImage
                    src={currentPhoto.url}
                    alt={currentPhoto.title}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                    fallbackTitle={currentPhoto.title}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#170D08]/85 via-transparent to-[#170D08]/25 pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Yaazh Empire Hotel Emblem Seal on Restaurant Photographs */}
                  {activeFacility.showHotelLogo && (
                    <div className="absolute top-4 left-4 flex items-center gap-2.5 bg-[#170D08]/88 backdrop-blur-sm border border-[#C89D54]/50 px-3 py-1.5 rounded-sm shadow-lg">
                      <YaazhLogo size="sm" customLogoUrl={customLogoUrl} />
                      <div>
                        <p className="font-serif text-xs font-semibold tracking-[0.14em] text-[#E2C382] uppercase">
                          Yaazh Empire Hotel
                        </p>
                        <p className="text-[10px] tracking-[0.12em] text-[#FAF6F0]/80 uppercase">
                          Amuthasurabi Dining
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Photo Counter */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-sm bg-[#170D08]/80 border border-[#C89D54]/35 text-[11px] font-semibold tracking-[0.16em] text-[#E2C382] tabular-nums">
                    {activePhotoIndex + 1} / {activeFacility.photos.length}
                  </div>

                  {/* Prev / Next Arrows */}
                  {activeFacility.photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevPhoto}
                        aria-label="Previous photograph"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-[#170D08]/80 hover:bg-[#C89D54] text-[#FAF6F0] hover:text-[#170D08] border border-[#E2C382]/35 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextPhoto}
                        aria-label="Next photograph"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-[#170D08]/80 hover:bg-[#C89D54] text-[#FAF6F0] hover:text-[#170D08] border border-[#E2C382]/35 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Photo Title & Caption */}
                  <div className="absolute bottom-4 left-5 right-5 text-[#FAF6F0]">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF6F0]">
                      {currentPhoto.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#FAF6F0]/85 mt-1">
                      {currentPhoto.caption}
                    </p>
                  </div>
                </div>

                {/* Clickable Photo Thumbnails Strip */}
                {activeFacility.photos.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {activeFacility.photos.map((photo, index) => {
                      const isSelected = index === activePhotoIndex;
                      return (
                        <button
                          key={photo.title}
                          type="button"
                          onClick={() => setActivePhotoIndex(index)}
                          className={`relative shrink-0 w-28 sm:w-32 h-18 sm:h-20 rounded-sm overflow-hidden border-2 transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#C89D54] shadow-[0_0_0_2px_rgba(200,157,84,0.3)]'
                              : 'border-transparent opacity-65 hover:opacity-100'
                          }`}
                        >
                          <FallbackImage
                            src={photo.url}
                            alt={photo.title}
                            className="w-full h-full object-cover"
                            containerClassName="w-full h-full"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Facility Details & Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 border-t border-[#24150E]/12 dark:border-[#C89D54]/20">
                  <div className="md:col-span-6 space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#9D7635] dark:text-[#E2C382]">
                      <Clock className="w-4 h-4" />
                      <span>
                        {t.hoursLabel}: {activeFacility.hours}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[#4B3427] dark:text-[#E7D8C5]/85">
                      {activeFacility.description}
                    </p>
                  </div>

                  <div className="md:col-span-6">
                    <h4 className="text-xs uppercase tracking-[0.16em] text-[#9D7635] dark:text-[#E2C382] font-semibold mb-3">
                      {t.highlightsLabel}
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#4B3427] dark:text-[#E7D8C5]/85">
                      {activeFacility.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#C89D54] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Airport Transfer Dual-Currency Fare Guide (USD & LKR) */}
                {activeFacility.isTransferService && (
                  <div className="pt-4 border-t border-[#24150E]/12 dark:border-[#C89D54]/20 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs uppercase tracking-[0.16em] text-[#9D7635] dark:text-[#E2C382] font-semibold">
                        Private Transfer Tariffs (USD &amp; LKR)
                      </h4>
                      <span className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75">
                        One-Way Chauffeur-Driven Rates
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {AIRPORT_TRANSFER_VEHICLES.map((vehicle) => (
                        <div
                          key={vehicle.id}
                          className="p-3.5 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-serif text-base font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                              {vehicle.name}
                            </p>
                            <span className="text-[11px] font-medium text-[#9D7635] dark:text-[#E2C382]">
                              {vehicle.capacityLabel}
                            </span>
                          </div>
                          <div className="space-y-1.5 pt-1 border-t border-[#24150E]/10 dark:border-[#C89D54]/15">
                            {AIRPORT_TRANSFER_AIRPORTS.map((airport) => (
                              <div
                                key={airport.id}
                                className="flex items-center justify-between gap-2 text-xs"
                              >
                                <span className="text-[#563C2E] dark:text-[#E7D8C5]/80 truncate">
                                  {airport.code} · {airport.name.split('(')[0].trim()}
                                </span>
                                <span className="font-semibold text-[#24150E] dark:text-[#E2C382] tabular-nums shrink-0">
                                  ${vehicle.ratesUsd[airport.id]} · LKR{' '}
                                  {vehicle.ratesLkr[airport.id].toLocaleString()}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tour Arrangement Destinations & Individual Guide Booking inside Modal */}
                {activeFacility.isTourService && (
                  <div className="pt-4 border-t border-[#24150E]/12 dark:border-[#C89D54]/20 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h4 className="text-xs uppercase tracking-[0.16em] text-[#9D7635] dark:text-[#E2C382] font-semibold">
                          6 Jaffna Landmarks &amp; Individual Tourist Guides
                        </h4>
                        <span className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75 block mt-0.5">
                          Book an individual specialist guide per destination
                        </span>
                      </div>
                      <div
                        role="group"
                        aria-label="Modal tour guide currency display"
                        className="inline-flex items-center gap-1 p-1 bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/15 dark:border-[#C89D54]/30 rounded-sm"
                      >
                        {(['BOTH', 'USD', 'LKR'] as const).map((curr) => (
                          <button
                            key={curr}
                            type="button"
                            onClick={() => setTourCurrency(curr)}
                            className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                              tourCurrency === curr
                                ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                                : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                            }`}
                          >
                            {curr === 'BOTH' ? 'USD & LKR' : curr === 'USD' ? '$ USD' : 'LKR'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {JAFFNA_TOUR_PLACES.map((place, placeIdx) => (
                        <div
                          key={place.id}
                          className="p-4 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-2.5">
                            <button
                              type="button"
                              onClick={() => setActivePhotoIndex(placeIdx)}
                              className="relative block w-full aspect-[16/9] rounded-sm overflow-hidden bg-[#170D08] cursor-pointer"
                            >
                              <FallbackImage
                                src={place.image}
                                alt={place.name}
                                className="w-full h-full object-cover"
                                containerClassName="w-full h-full"
                              />
                              <span className="absolute bottom-2 left-2.5 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] bg-[#170D08]/85 text-[#E2C382] rounded-sm">
                                {place.duration} · {place.distanceFromHotel}
                              </span>
                            </button>
                            <div>
                              <h5 className="font-serif text-lg font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                                {place.name}
                              </h5>
                              <p className="text-xs text-[#563C2E] dark:text-[#E7D8C5]/80 mt-1 leading-relaxed">
                                {place.description}
                              </p>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-[#24150E]/10 dark:border-[#C89D54]/20 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="w-8 h-8 rounded-full bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08] flex items-center justify-center text-xs font-serif font-semibold shrink-0">
                                  {place.guide.initials}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                                    {place.guide.name}
                                  </p>
                                  <p className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75 truncate">
                                    {place.guide.languages.join(' · ')}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right tabular-nums shrink-0">
                                {tourCurrency === 'BOTH' ? (
                                  <>
                                    <span className="text-xs font-semibold text-[#24150E] dark:text-[#E2C382] block leading-tight">
                                      ${place.guide.feeUsd} USD
                                    </span>
                                    <span className="text-[11px] font-semibold text-[#9D7635] dark:text-[#FAF6F0]/90 block leading-tight mt-0.5">
                                      LKR {place.guide.feeLkr.toLocaleString()}
                                    </span>
                                  </>
                                ) : tourCurrency === 'USD' ? (
                                  <span className="text-xs font-semibold text-[#24150E] dark:text-[#E2C382] block">
                                    ${place.guide.feeUsd} USD
                                  </span>
                                ) : (
                                  <span className="text-xs font-semibold text-[#24150E] dark:text-[#E2C382] block">
                                    LKR {place.guide.feeLkr.toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                            <p className="text-[11px] text-[#563C2E] dark:text-[#E7D8C5]/75">
                              {place.guide.bio}
                            </p>
                            {onBookTourGuide && (
                              <button
                                type="button"
                                onClick={() => {
                                  closeFacility();
                                  onBookTourGuide(place.id);
                                }}
                                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] to-[#C89D54] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all cursor-pointer"
                              >
                                <span>Book {place.guide.name}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Footer */}
                <div className="pt-4 border-t border-[#24150E]/12 dark:border-[#C89D54]/20 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeFacility}
                    className="px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#4B3427] dark:text-[#E7D8C5] border border-[#24150E]/20 dark:border-[#C89D54]/30 hover:border-[#24150E] dark:hover:border-[#E2C382] rounded-sm transition-colors cursor-pointer"
                  >
                    {t.closeBtn}
                  </button>
                  {activeFacility.isDiningVenue && onReserveTable && (
                    <button
                      type="button"
                      onClick={() => {
                        closeFacility();
                        onReserveTable();
                      }}
                      className="inline-flex items-center gap-2 px-7 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all cursor-pointer"
                    >
                      <span>{t.reserveRestaurantBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                  {activeFacility.isTransferService && onBookTransfer && (
                    <button
                      type="button"
                      onClick={() => {
                        closeFacility();
                        onBookTransfer();
                      }}
                      className="inline-flex items-center gap-2 px-7 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all cursor-pointer"
                    >
                      <span>{t.bookTransferBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                  {activeFacility.isTourService && onBookTourGuide && (
                    <button
                      type="button"
                      onClick={() => {
                        closeFacility();
                        onBookTourGuide(JAFFNA_TOUR_PLACES[0].id);
                      }}
                      className="inline-flex items-center gap-2 px-7 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all cursor-pointer"
                    >
                      <span>{t.bookTourBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
