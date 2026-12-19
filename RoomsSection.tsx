import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  BedDouble,
  Maximize2,
  Users,
  Eye,
  Compass,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  FESTIVAL_DISCOUNTS,
  FestivalOfferId,
  RoomItem,
  formatCurrencyUsd,
} from '../data/hotelData';
import { FallbackImage, HeritageDivider } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

interface RoomsSectionProps {
  rooms: RoomItem[];
  t: TranslationPack['rooms'];
  onViewDetails: (room: RoomItem) => void;
  onView360: (room: RoomItem) => void;
  onBookRoom: (room: RoomItem, festivalId?: FestivalOfferId) => void;
  onOpenPhotoManager: () => void;
}

type CategoryFilter = 'all' | 'suite' | 'deluxe' | 'family' | 'outdoor';
type AmenityFilter = 'all' | 'balcony' | 'room-service-24h' | 'workspace';
type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'size-desc';

export function RoomsSection({
  rooms,
  t,
  onViewDetails,
  onView360,
  onBookRoom,
  onOpenPhotoManager,
}: RoomsSectionProps) {
  const [currency, setCurrency] = useState<'USD' | 'LKR'>('USD');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [amenityFilter, setAmenityFilter] = useState<AmenityFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [previewFestival, setPreviewFestival] = useState<FestivalOfferId>('none');

  const activePreviewFestival =
    FESTIVAL_DISCOUNTS.find((f) => f.id === previewFestival) || null;

  const formatPrice = (room: RoomItem) => {
    if (currency === 'LKR') {
      return `LKR ${room.priceLkr.toLocaleString()}`;
    }
    return `$${room.priceUsd}`;
  };

  const formatDiscountedPrice = (room: RoomItem, discountPercent: number) => {
    if (currency === 'LKR') {
      const discountedLkr = room.priceLkr - Math.round((room.priceLkr * discountPercent) / 100);
      return `LKR ${discountedLkr.toLocaleString()}`;
    }
    const discountedUsd = Number((room.priceUsd * (1 - discountPercent / 100)).toFixed(2));
    return formatCurrencyUsd(discountedUsd);
  };

  const categoryTabs: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: t.filterAll },
    { id: 'suite', label: t.filterSuites },
    { id: 'deluxe', label: t.filterDeluxe },
    { id: 'family', label: t.filterFamily },
    { id: 'outdoor', label: t.filterOutdoor },
  ];

  const amenityOptions: Array<{ id: AmenityFilter; label: string }> = [
    { id: 'all', label: t.amenityAll },
    { id: 'balcony', label: t.amenityBalconyTerrace },
    { id: 'room-service-24h', label: t.amenityRoomService24h },
    { id: 'workspace', label: t.amenityWorkspace },
  ];

  const filteredRooms = useMemo(() => {
    const matches = rooms.filter((room) => {
      if (categoryFilter === 'suite' && room.category !== 'suite') return false;
      if (categoryFilter === 'deluxe' && room.category !== 'deluxe') return false;
      if (categoryFilter === 'family' && room.maxGuests < 3) return false;
      if (
        categoryFilter === 'outdoor' &&
        room.outdoorType !== 'balcony' &&
        room.outdoorType !== 'terrace'
      ) {
        return false;
      }

      if (amenityFilter === 'balcony') {
        const hasOutdoor = room.facilities.some(
          (f) => f.toLowerCase().includes('balcony') || f.toLowerCase().includes('terrace')
        );
        if (!hasOutdoor) return false;
      } else if (amenityFilter === 'room-service-24h') {
        if (!room.facilities.some((f) => f.toLowerCase().includes('24h'))) return false;
      } else if (amenityFilter === 'workspace') {
        if (!room.facilities.some((f) => f.toLowerCase().includes('desk'))) return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    if (sortBy === 'size-desc') {
      return [...matches].sort((a, b) => b.sizeSqm - a.sizeSqm);
    }
    return matches;
  }, [rooms, categoryFilter, amenityFilter, sortBy]);

  const hasActiveFilters =
    categoryFilter !== 'all' || amenityFilter !== 'all' || sortBy !== 'recommended';

  const resetAllFilters = () => {
    setCategoryFilter('all');
    setAmenityFilter('all');
    setSortBy('recommended');
  };

  return (
    <section
      id="rooms"
      className="py-20 sm:py-28 bg-[#F4ECE1] dark:bg-[#1B100A] text-[#24150E] dark:text-[#FAF6F0] border-y border-[#24150E]/8 dark:border-[#C89D54]/15 transition-colors duration-300"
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

        {/* Currency Switcher & Custom Photo Manager Row */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#24150E]/10 dark:border-[#C89D54]/20 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-[0.14em] text-[#6E5343] dark:text-[#E2C382]/80 font-medium mr-1">
              {t.ratesIn}
            </span>
            <div className="inline-flex items-center p-1 bg-[#E8DDD0] dark:bg-[#140B06] rounded-sm">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#FAF6F0] dark:text-[#170D08]'
                    : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                }`}
              >
                USD
              </button>
              <button
                type="button"
                onClick={() => setCurrency('LKR')}
                className={`px-3 py-1 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                  currency === 'LKR'
                    ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#FAF6F0] dark:text-[#170D08]'
                    : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                }`}
              >
                LKR
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPhotoManager}
            className="text-xs font-medium tracking-wide text-[#7C5B24] dark:text-[#E2C382] hover:text-[#24150E] dark:hover:text-[#FAF6F0] underline underline-offset-4 transition-colors cursor-pointer"
          >
            {t.updatePhotos}
          </button>
        </div>

        {/* Subtle Seasonal Festival Offers Banner */}
        <div className="mt-5 bg-[#FFFFFF]/90 dark:bg-[#24150E]/95 border border-[#C89D54]/30 rounded-sm p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="flex items-start sm:items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#24150E] dark:text-[#FAF6F0]">
                Seasonal Festival Offers
              </p>
              <p className="text-xs text-[#563C2E] dark:text-[#E7D8C5]/80">
                Select a festival below to preview discounted suite rates or apply at booking.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Seasonal festival discounts">
            {FESTIVAL_DISCOUNTS.map((offer) => {
              const isSelected = previewFestival === offer.id;
              return (
                <button
                  key={offer.id}
                  type="button"
                  onClick={() =>
                    setPreviewFestival((prev) => (prev === offer.id ? 'none' : offer.id))
                  }
                  title={offer.seasonNote}
                  className={`px-3 py-1.5 text-xs rounded-sm border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    isSelected
                      ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08] border-[#C89D54] font-semibold'
                      : 'bg-[#FAF6F0] dark:bg-[#170D08] text-[#4B3427] dark:text-[#E7D8C5]/90 border-[#24150E]/15 dark:border-[#C89D54]/30 hover:border-[#C89D54]'
                  }`}
                >
                  {offer.name}:{' '}
                  <span className={isSelected ? 'font-semibold' : 'font-semibold text-[#9D7635] dark:text-[#E2C382]'}>
                    {offer.discountPercent}% OFF
                  </span>
                </button>
              );
            })}
            {activePreviewFestival && (
              <button
                type="button"
                onClick={() => setPreviewFestival('none')}
                className="px-2 py-1 text-[11px] font-medium text-[#7C5B24] dark:text-[#E2C382] underline underline-offset-4 cursor-pointer"
              >
                Standard Rates
              </button>
            )}
          </div>
        </div>

        {/* Room Filters & Sort Bar */}
        <div className="mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/75 dark:bg-[#24150E]/90 border border-[#C89D54]/25 rounded-sm p-3.5 sm:p-4">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Room category filters">
            {categoryTabs.map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08] font-semibold'
                      : 'bg-[#F4ECE1] dark:bg-[#170D08] text-[#4B3427] dark:text-[#E7D8C5]/80 hover:text-[#24150E] dark:hover:text-[#FAF6F0] hover:bg-[#E8DDD0] dark:hover:bg-[#311C12]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Amenity Filter + Sort + Count */}
          <div className="flex flex-wrap items-center gap-2.5 lg:ml-auto">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#6E5343] dark:text-[#E7D8C5]/80">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382]" />
              <select
                aria-label="Filter by room amenity"
                value={amenityFilter}
                onChange={(e) => setAmenityFilter(e.target.value as AmenityFilter)}
                className="px-2.5 py-1.5 text-xs bg-[#FAF6F0] dark:bg-[#170D08] border border-[#24150E]/15 dark:border-[#C89D54]/30 rounded-sm text-[#24150E] dark:text-[#FAF6F0] focus:outline-none focus:border-[#C89D54] cursor-pointer"
              >
                {amenityOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <select
              aria-label={t.sortLabel}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-2.5 py-1.5 text-xs bg-[#FAF6F0] dark:bg-[#170D08] border border-[#24150E]/15 dark:border-[#C89D54]/30 rounded-sm text-[#24150E] dark:text-[#FAF6F0] focus:outline-none focus:border-[#C89D54] cursor-pointer"
            >
              <option value="recommended">{t.sortRecommended}</option>
              <option value="price-asc">{t.sortPriceAsc}</option>
              <option value="price-desc">{t.sortPriceDesc}</option>
              <option value="size-desc">{t.sortSizeDesc}</option>
            </select>

            <span className="text-xs text-[#6E5343] dark:text-[#E7D8C5]/75 tabular-nums pl-1 whitespace-nowrap">
              {filteredRooms.length} {t.showingCount}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#7C5B24] dark:text-[#E2C382] hover:text-[#24150E] dark:hover:text-[#FAF6F0] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.resetFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <div className="mt-10 bg-white dark:bg-[#24150E] border border-[#C89D54]/25 rounded-sm p-10 text-center space-y-4">
            <p className="text-sm text-[#563C2E] dark:text-[#E7D8C5]/85">{t.noMatches}</p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF6F0] dark:text-[#170D08] bg-[#24150E] dark:bg-[#C89D54] hover:bg-[#3B2418] rounded-sm cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.resetFilters}</span>
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredRooms.map((room, index) => (
                <motion.article
                  key={room.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  data-cursor="interactive"
                  className="group bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/10 dark:border-[#C89D54]/20 rounded-sm overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-[0_22px_50px_-15px_rgba(36,21,14,0.18)]"
                >
                  {/* Room Photograph + Interactive 360 Trigger */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#24150E]">
                    <FallbackImage
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      containerClassName="w-full h-full"
                      fallbackTitle={room.name}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#170D08]/70 via-transparent to-[#170D08]/25 opacity-80 group-hover:opacity-65 transition-opacity duration-300 pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Top-Left 360 Virtual Tour Button */}
                    <button
                      type="button"
                      onClick={() => onView360(room)}
                      className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#170D08]/88 hover:bg-[#E2C382] text-[#E2C382] hover:text-[#170D08] border border-[#C89D54]/50 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 cursor-pointer shadow-md"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>{t.view360}</span>
                    </button>

                    {/* Top-Right Active Festival Preview Badge */}
                    {activePreviewFestival && (
                      <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-sm bg-[#24150E]/92 border border-[#E2C382]/60 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#E2C382] shadow-md">
                        {activePreviewFestival.name} · {activePreviewFestival.discountPercent}% OFF
                      </span>
                    )}

                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-[#FAF6F0]">
                      <span className="text-xs tracking-[0.16em] uppercase text-[#E2C382] font-medium">
                        {room.tagline}
                      </span>
                      <div className="text-right shrink-0">
                        {activePreviewFestival && (
                          <span className="block text-xs line-through text-[#FAF6F0]/65 tabular-nums">
                            {formatPrice(room)}
                          </span>
                        )}
                        <span className="font-serif text-xl font-semibold tabular-nums text-[#FAF6F0]">
                          {activePreviewFestival
                            ? formatDiscountedPrice(room, activePreviewFestival.discountPercent)
                            : formatPrice(room)}
                          <span className="text-xs font-sans font-normal text-[#FAF6F0]/80">
                            {' '}
                            {t.perNight}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <h3 className="font-serif text-2xl font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                      {room.name}
                    </h3>

                    {/* Quick Unboxed Specs */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E5343] dark:text-[#E7D8C5]/75 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382]" />
                        {room.sizeSqm} sqm
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382]" />
                        {room.capacity}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <BedDouble className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382]" />
                        {room.bedType}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#4B3427] dark:text-[#E7D8C5]/85">
                      {room.description}
                    </p>

                    {/* Unboxed Facilities Metadata */}
                    <div className="mt-5 pt-4 border-t border-[#24150E]/10 dark:border-[#C89D54]/20">
                      <p className="text-[11px] uppercase tracking-[0.15em] text-[#9D7635] dark:text-[#E2C382] font-semibold mb-1.5">
                        {t.includedFacilities}
                      </p>
                      <p className="text-xs leading-relaxed text-[#563C2E] dark:text-[#E7D8C5]/75">
                        {room.facilities.join(' · ')}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => onViewDetails(room)}
                        className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#24150E] dark:text-[#FAF6F0] border border-[#24150E]/25 dark:border-[#C89D54]/30 hover:border-[#24150E] dark:hover:border-[#E2C382] hover:bg-[#FAF6F0] dark:hover:bg-[#311C12] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.viewDetails}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onView360(room)}
                        className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#7C5B24] dark:text-[#E2C382] border border-[#C89D54]/50 hover:bg-[#24150E] dark:hover:bg-[#C89D54] hover:text-[#E2C382] dark:hover:text-[#170D08] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Compass className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.view360}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookRoom(room, previewFestival)}
                        className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all duration-200 cursor-pointer whitespace-nowrap"
                      >
                        <span>{t.bookNow}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
