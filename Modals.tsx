import { useState, FormEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from 'firebase/auth';
import {
  X,
  CheckCircle2,
  BedDouble,
  Maximize2,
  Users,
  Eye,
  Calendar,
  Upload,
  RotateCcw,
  Compass,
  Plane,
  ShieldCheck,
  Minus,
  Plus,
  Sparkles,
  UserCheck,
  Languages,
} from 'lucide-react';
import {
  RoomItem,
  DEFAULT_IMAGES,
  AIRPORT_TRANSFER_VEHICLES,
  AIRPORT_TRANSFER_AIRPORTS,
  FESTIVAL_DISCOUNTS,
  FestivalOfferId,
  JAFFNA_TOUR_PLACES,
  formatCurrencyUsd,
} from '../data/hotelData';
import { createReservationRecord } from '../firebase';
import { FallbackImage, HeritageDivider } from './TamilMotifs';

/* -------------------- 1. Room Details Modal -------------------- */
interface RoomDetailsModalProps {
  room: RoomItem | null;
  onClose: () => void;
  onView360?: (room: RoomItem) => void;
  onBookRoom: (room: RoomItem) => void;
}

export function RoomDetailsModal({ room, onClose, onView360, onBookRoom }: RoomDetailsModalProps) {
  return (
    <AnimatePresence>
      {room && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#120A06]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={room.name}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] dark:bg-[#1B100A] text-[#24150E] dark:text-[#FAF6F0] max-w-3xl w-full rounded-sm overflow-hidden shadow-2xl border border-[#C89D54]/30 my-auto max-h-[90vh] flex flex-col"
          >
            <div className="relative h-64 sm:h-80 bg-[#24150E] shrink-0">
              <FallbackImage
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#170D08]/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close room details"
                className="absolute top-4 right-4 w-10 h-10 rounded-sm bg-[#170D08]/75 text-[#FAF6F0] hover:text-[#E2C382] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-2 text-[#FAF6F0]">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#E2C382]">
                    {room.tagline}
                  </p>
                  <h3 className="font-serif text-3xl font-semibold mt-0.5">
                    {room.name}
                  </h3>
                </div>
                <p className="font-serif text-2xl font-semibold text-[#E2C382] tabular-nums">
                  ${room.priceUsd}
                  <span className="text-xs font-sans font-normal text-[#FAF6F0]/80"> / night</span>
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#563C2E] dark:text-[#E7D8C5]/80 pb-4 border-b border-[#24150E]/12 dark:border-[#C89D54]/20 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382]" />
                  {room.sizeSqm} sqm
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382]" />
                  {room.capacity}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382]" />
                  {room.bedType}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382]" />
                  {room.view}
                </span>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#4B3427] dark:text-[#E7D8C5]/85">
                {room.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.16em] text-[#9D7635] dark:text-[#E2C382] font-semibold mb-3">
                    Suite Highlights
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#4B3427] dark:text-[#E7D8C5]/85">
                    {room.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#C89D54] mt-1">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-[0.16em] text-[#9D7635] dark:text-[#E2C382] font-semibold mb-3">
                    Confirmed Facilities
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#4B3427] dark:text-[#E7D8C5]/85">
                    {room.facilities.map((fac) => (
                      <li key={fac} className="flex items-start gap-2">
                        <span className="text-[#C89D54] mt-1">·</span>
                        <span>{fac}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#24150E]/12 dark:border-[#C89D54]/20 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#4B3427] dark:text-[#E7D8C5] border border-[#24150E]/20 dark:border-[#C89D54]/30 hover:border-[#24150E] dark:hover:border-[#E2C382] rounded-sm transition-colors cursor-pointer"
                >
                  Close
                </button>
                {onView360 && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onView360(room);
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#7C5B24] dark:text-[#E2C382] border border-[#C89D54]/60 hover:bg-[#24150E] dark:hover:bg-[#C89D54] hover:text-[#E2C382] dark:hover:text-[#170D08] rounded-sm transition-colors cursor-pointer"
                  >
                    <Compass className="w-4 h-4" />
                    <span>360° View</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookRoom(room);
                  }}
                  className="px-7 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all cursor-pointer"
                >
                  Book This Suite
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------- 2. Reservation / Booking Modal -------------------- */
interface BookingModalProps {
  isOpen: boolean;
  rooms: RoomItem[];
  initialRoomId?: string;
  initialMode?: 'stay' | 'dining' | 'transfer' | 'tour';
  initialFestival?: FestivalOfferId;
  initialTourPlaceId?: string;
  user?: User | null;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  rooms,
  initialRoomId,
  initialMode = 'stay',
  initialFestival = 'none',
  initialTourPlaceId,
  user,
  onClose,
}: BookingModalProps) {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0];

  const [bookingType, setBookingType] = useState<'stay' | 'dining' | 'transfer' | 'tour'>(
    initialMode
  );
  const [selectedRoomId, setSelectedRoomId] = useState(
    initialRoomId || rooms[0]?.id || ''
  );
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState('2 Adults');
  const [stayCurrency, setStayCurrency] = useState<'USD' | 'LKR'>('USD');
  const [selectedFestival, setSelectedFestival] = useState<FestivalOfferId>(initialFestival);
  const [transferVehicle, setTransferVehicle] = useState<'van' | 'car'>('van');
  const [transferAirportId, setTransferAirportId] = useState<'jaf' | 'cmb' | 'station'>('jaf');
  const [transferDirection, setTransferDirection] = useState<
    'Airport Pickup → Hotel' | 'Hotel → Airport Drop-off' | 'Round-Trip Transfer'
  >('Airport Pickup → Hotel');
  const [pickupTime, setPickupTime] = useState('09:30');
  const [flightNumber, setFlightNumber] = useState('');
  const [transferPassengers, setTransferPassengers] = useState('2 Tourists');
  const [transferCurrency, setTransferCurrency] = useState<'USD' | 'LKR'>('USD');
  const [tourPlaceId, setTourPlaceId] = useState(
    initialTourPlaceId || JAFFNA_TOUR_PLACES[0].id
  );
  const [tourTimeSlot, setTourTimeSlot] = useState('07:30 AM · Morning');
  const [tourGuests, setTourGuests] = useState('2 Guests');
  const [tourTransport, setTourTransport] = useState<
    'Private Hotel A/C Car Included' | 'Executive Tourist Van' | 'Dedicated Guide Only'
  >('Private Hotel A/C Car Included');
  const [tourCurrency, setTourCurrency] = useState<'BOTH' | 'USD' | 'LKR'>('BOTH');
  const [guestName, setGuestName] = useState(user?.displayName || '');
  const [guestEmail, setGuestEmail] = useState(user?.email || '');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const selectedRoom =
    rooms.find((r) => r.id === selectedRoomId) || rooms[0];

  const rawNights = Math.round(
    (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const nights = Math.max(1, Number.isFinite(rawNights) ? rawNights : 1);
  const activeFestival =
    FESTIVAL_DISCOUNTS.find((f) => f.id === selectedFestival) || null;
  const discountPercent = activeFestival?.discountPercent || 0;
  const originalTotalUsd = selectedRoom ? selectedRoom.priceUsd * nights : 0;
  const originalTotalLkr = selectedRoom ? selectedRoom.priceLkr * nights : 0;
  const discountUsd = Number(((originalTotalUsd * discountPercent) / 100).toFixed(2));
  const discountLkr = Math.round((originalTotalLkr * discountPercent) / 100);
  const totalEstimate = Number((originalTotalUsd - discountUsd).toFixed(2));
  const totalEstimateLkr = originalTotalLkr - discountLkr;

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckIn(nextCheckIn);
    if (nextCheckIn && checkOut && new Date(checkOut) <= new Date(nextCheckIn)) {
      const nextDay = new Date(new Date(nextCheckIn).getTime() + 86400000)
        .toISOString()
        .split('T')[0];
      setCheckOut(nextDay);
    }
  };

  const handleAdjustNights = (delta: number) => {
    const nextNights = Math.min(30, Math.max(1, nights + delta));
    const baseMs = checkIn ? new Date(checkIn).getTime() : Date.now();
    const nextCheckOut = new Date(baseMs + nextNights * 86400000)
      .toISOString()
      .split('T')[0];
    setCheckOut(nextCheckOut);
  };

  const selectedVehicle =
    AIRPORT_TRANSFER_VEHICLES.find((v) => v.id === transferVehicle) ||
    AIRPORT_TRANSFER_VEHICLES[0];
  const selectedAirport =
    AIRPORT_TRANSFER_AIRPORTS.find((a) => a.id === transferAirportId) ||
    AIRPORT_TRANSFER_AIRPORTS[0];
  const unitRateUsd = selectedVehicle.ratesUsd[transferAirportId];
  const unitRateLkr = selectedVehicle.ratesLkr[transferAirportId];
  const totalTransferUsd =
    transferDirection === 'Round-Trip Transfer' ? unitRateUsd * 2 : unitRateUsd;
  const totalTransferLkr =
    transferDirection === 'Round-Trip Transfer' ? unitRateLkr * 2 : unitRateLkr;

  const selectedTourPlace =
    JAFFNA_TOUR_PLACES.find((p) => p.id === tourPlaceId) || JAFFNA_TOUR_PLACES[0];
  const tourFeeUsd = selectedTourPlace.guide.feeUsd;
  const tourFeeLkr = selectedTourPlace.guide.feeLkr;

  const handleConfirm = async (e: FormEvent) => {
    e.preventDefault();
    if (bookingType === 'stay') {
      if (!checkIn || !checkOut || new Date(checkOut).getTime() <= new Date(checkIn).getTime()) {
        setError('Check-out date must be at least 1 night after your check-in date.');
        return;
      }
    } else if (!checkIn) {
      setError('Please select a preferred date.');
      return;
    }

    if (guestName.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!guestEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (guestPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setError('');
    setSubmitting(true);
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const refCode = `YEH-${randomNum}`;

    const resolvedRoomId =
      bookingType === 'stay'
        ? selectedRoom?.id || 'royal-heritage-suite'
        : bookingType === 'dining'
          ? 'royal-dining'
          : bookingType === 'tour'
            ? selectedTourPlace.id
            : `transfer-${transferVehicle}`;

    const resolvedRoomName =
      bookingType === 'stay'
        ? selectedRoom?.name || 'Royal Heritage Suite'
        : bookingType === 'dining'
          ? 'Yaazh Royal Dining Room'
          : bookingType === 'tour'
            ? `${selectedTourPlace.name} · ${selectedTourPlace.guide.name}`.slice(0, 80)
            : `${selectedVehicle.name} (${selectedAirport.code})`;

    const stayPromoPrefix =
      bookingType === 'stay' && activeFestival
        ? `[Festival Offer: ${activeFestival.name} (${activeFestival.discountPercent}% OFF)] `
        : '';

    const tourNotesPrefix =
      bookingType === 'tour'
        ? `[Guide: ${selectedTourPlace.guide.name} (${selectedTourPlace.guide.languages.join('/')}) · ${tourTransport} · ${
            tourCurrency === 'BOTH'
              ? `$${tourFeeUsd} / LKR ${tourFeeLkr.toLocaleString()}`
              : tourCurrency === 'USD'
                ? `$${tourFeeUsd} USD`
                : `LKR ${tourFeeLkr.toLocaleString()}`
          }] `
        : '';

    const transferNotesPrefix =
      bookingType === 'transfer'
        ? `[${transferDirection} · ${transferCurrency} ${
            transferCurrency === 'USD'
              ? `$${totalTransferUsd.toLocaleString()}`
              : `LKR ${totalTransferLkr.toLocaleString()}`
          }${flightNumber.trim() ? ` · Flight ${flightNumber.trim()}` : ''}] `
        : bookingType === 'tour'
          ? tourNotesPrefix
          : stayPromoPrefix;

    try {
      await createReservationRecord({
        referenceCode: refCode,
        bookingType,
        roomId: resolvedRoomId,
        roomName: resolvedRoomName,
        checkIn,
        checkOut:
          bookingType === 'stay'
            ? checkOut
            : bookingType === 'transfer'
              ? pickupTime
              : bookingType === 'tour'
                ? tourTimeSlot.split(' · ')[0]
                : checkIn,
        guests:
          bookingType === 'transfer'
            ? `${transferPassengers} · ${transferDirection}`
            : bookingType === 'tour'
              ? `${tourGuests} · Guide: ${selectedTourPlace.guide.name}`
              : guests,
        guestName: guestName.trim(),
        guestEmail: guestEmail.trim(),
        guestPhone: guestPhone.trim(),
        specialRequests: `${transferNotesPrefix}${specialRequests.trim()}`.trim(),
        estimatedTotalUsd:
          bookingType === 'stay'
            ? totalEstimate
            : bookingType === 'transfer'
              ? totalTransferUsd
              : bookingType === 'tour'
                ? tourFeeUsd
                : 0,
      });
      setConfirmationRef(refCode);
    } catch {
      setError('Unable to save reservation right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setConfirmationRef(null);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 bg-[#120A06]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Reservation Request"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] dark:bg-[#1B100A] text-[#24150E] dark:text-[#FAF6F0] max-w-2xl w-full rounded-sm overflow-hidden shadow-2xl border border-[#C89D54]/35 my-auto max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#24150E] text-[#FAF6F0] px-6 sm:px-8 py-5 flex items-center justify-between border-b border-[#C89D54]/25">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E2C382]">
                  Yaazh Empire Concierge
                </p>
                <h3 className="font-serif text-2xl font-semibold mt-0.5">
                  {bookingType === 'stay'
                    ? 'Reserve Your Stay'
                    : bookingType === 'dining'
                      ? 'Reserve a Dining Table'
                      : bookingType === 'tour'
                        ? 'Book Jaffna Tour & Personal Guide'
                        : 'Reserve Airport Transfer'}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close reservation dialog"
                className="w-9 h-9 rounded-sm text-[#FAF6F0]/80 hover:text-[#E2C382] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              {confirmationRef ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#24150E] text-[#E2C382] border border-[#C89D54]/40 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9D7635] dark:text-[#E2C382] font-semibold">
                    Reservation Request Confirmed
                  </p>
                  <h4 className="font-serif text-3xl font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                    Vanakkam, {guestName}
                  </h4>
                  <HeritageDivider tone="dark" className="my-3" />
                  <p className="text-sm text-[#4B3427] dark:text-[#E7D8C5]/85 max-w-md mx-auto leading-relaxed">
                    Your{' '}
                    {bookingType === 'stay'
                      ? `${selectedRoom?.name} (${nights} ${nights === 1 ? 'night' : 'nights'})`
                      : bookingType === 'dining'
                        ? 'Amuthasurabi Dining table'
                        : bookingType === 'tour'
                          ? `${selectedTourPlace.name} private tour with personal guide ${selectedTourPlace.guide.name}`
                          : `${selectedVehicle.name} (${selectedAirport.code} · ${transferDirection})`}{' '}
                    request has been logged. Our concierge will send formal confirmation to{' '}
                    <span className="font-semibold">{guestEmail}</span>.
                  </p>
                  <div className="max-w-sm mx-auto bg-[#FFFFFF] dark:bg-[#24150E] border border-[#C89D54]/40 px-6 py-4 rounded-sm mt-2 space-y-2">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#6E5343] dark:text-[#E2C382]/80 block">
                        Reference Number
                      </span>
                      <span className="font-serif text-2xl font-semibold text-[#24150E] dark:text-[#FAF6F0] tabular-nums">
                        {confirmationRef}
                      </span>
                    </div>
                    {bookingType !== 'dining' && (
                      <div className="pt-2 border-t border-[#24150E]/10 dark:border-[#C89D54]/20 space-y-1.5 text-xs text-[#563C2E] dark:text-[#E7D8C5]/85">
                        {bookingType === 'stay' && activeFestival && (
                          <>
                            <div className="flex items-center justify-between gap-2">
                              <span>Original Price:</span>
                              <span className="line-through text-[#6E5343] dark:text-[#E7D8C5]/65 tabular-nums">
                                {stayCurrency === 'USD'
                                  ? formatCurrencyUsd(originalTotalUsd)
                                  : `LKR ${originalTotalLkr.toLocaleString()}`}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2 text-[#1D6B44] dark:text-[#6EE7B7]">
                              <span>
                                {activeFestival.name} ({activeFestival.discountPercent}% OFF):
                              </span>
                              <span className="font-medium tabular-nums">
                                -{stayCurrency === 'USD'
                                  ? formatCurrencyUsd(discountUsd)
                                  : `LKR ${discountLkr.toLocaleString()}`}
                              </span>
                            </div>
                          </>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <span>
                            {bookingType === 'stay' && activeFestival
                              ? 'Final Discounted Total:'
                              : bookingType === 'tour'
                                ? 'Guide Fee:'
                                : 'Estimated Total:'}
                          </span>
                          <span className="font-semibold text-[#24150E] dark:text-[#E2C382] tabular-nums">
                            {bookingType === 'stay'
                              ? `${formatCurrencyUsd(totalEstimate)} · LKR ${totalEstimateLkr.toLocaleString()}`
                              : bookingType === 'tour'
                                ? tourCurrency === 'BOTH'
                                  ? `$${tourFeeUsd.toLocaleString()} USD · LKR ${tourFeeLkr.toLocaleString()}`
                                  : tourCurrency === 'USD'
                                    ? `$${tourFeeUsd.toLocaleString()} USD`
                                    : `LKR ${tourFeeLkr.toLocaleString()}`
                                : `$${totalTransferUsd.toLocaleString()} · LKR ${totalTransferLkr.toLocaleString()}`}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="min-h-[44px] px-8 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF6F0] dark:text-[#170D08] bg-[#24150E] dark:bg-[#C89D54] hover:bg-[#3B2418] rounded-sm cursor-pointer"
                    >
                      Return to Website
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleConfirm} className="space-y-5" noValidate>
                  {/* Stay / Dining / Airport Transfer Toggle */}
                  <div className="flex flex-wrap gap-1.5 p-1 bg-[#E8DDD0] dark:bg-[#140B06] rounded-sm w-fit">
                    <button
                      type="button"
                      onClick={() => setBookingType('stay')}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                        bookingType === 'stay'
                          ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                          : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                      }`}
                    >
                      Suite Reservation
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingType('dining')}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                        bookingType === 'dining'
                          ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                          : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                      }`}
                    >
                      Dining Table
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingType('transfer')}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                        bookingType === 'transfer'
                          ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                          : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                      }`}
                    >
                      <Plane className="w-3.5 h-3.5" />
                      <span>Airport Transfer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingType('tour')}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                        bookingType === 'tour'
                          ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                          : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                      }`}
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Tour &amp; Guide</span>
                    </button>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs text-[#9A2D24] dark:text-red-200 bg-[#9A2D24]/8 dark:bg-red-950/60 border border-[#9A2D24]/25 dark:border-red-400/35 px-3.5 py-2.5 rounded-sm font-medium"
                    >
                      {error}
                    </p>
                  )}

                  {bookingType === 'stay' ? (
                    <>
                      <div>
                        <label htmlFor="booking-room" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                          Select Room or Suite
                        </label>
                        <select
                          id="booking-room"
                          value={selectedRoomId}
                          onChange={(e) => setSelectedRoomId(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                        >
                          {rooms.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.name} — ${r.priceUsd} / night
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label htmlFor="booking-checkin" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Check-in Date
                          </label>
                          <div className="relative">
                            <input
                              id="booking-checkin"
                              type="date"
                              value={checkIn}
                              min={today}
                              onChange={(e) => handleCheckInChange(e.target.value)}
                              className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] tabular-nums"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="booking-checkout" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Check-out Date
                          </label>
                          <input
                            id="booking-checkout"
                            type="date"
                            value={checkOut}
                            min={
                              checkIn
                                ? new Date(new Date(checkIn).getTime() + 86400000)
                                    .toISOString()
                                    .split('T')[0]
                                : tomorrow
                            }
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] tabular-nums"
                          />
                        </div>
                        <div>
                          <label htmlFor="booking-guests" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Guests
                          </label>
                          <select
                            id="booking-guests"
                            value={guests}
                            onChange={(e) => setGuests(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                          >
                            <option>1 Adult</option>
                            <option>2 Adults</option>
                            <option>2 Adults · 1 Child</option>
                            <option>2 Adults · 2 Children</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-festival"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382]" />
                          <span>Festival Offer / Promo</span>
                        </label>
                        <select
                          id="booking-festival"
                          value={selectedFestival}
                          onChange={(e) => setSelectedFestival(e.target.value as FestivalOfferId)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] cursor-pointer"
                        >
                          <option value="none">None (Standard Rate)</option>
                          {FESTIVAL_DISCOUNTS.map((offer) => (
                            <option key={offer.id} value={offer.id}>
                              {offer.optionLabel}
                            </option>
                          ))}
                        </select>
                      </div>
                    </>
                  ) : bookingType === 'dining' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="dining-date" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                          Preferred Evening
                        </label>
                        <input
                          id="dining-date"
                          type="date"
                          value={checkIn}
                          min={today}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] tabular-nums"
                        />
                      </div>
                      <div>
                        <label htmlFor="dining-guests" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                          Party Size
                        </label>
                        <select
                          id="dining-guests"
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                        >
                          <option>2 Guests</option>
                          <option>4 Guests</option>
                          <option>6 Guests</option>
                          <option>Private Courtyard Celebration (8+)</option>
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Van vs Sedan Car Selector & Currency Toggle */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <p className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85">
                            Choose Your Chauffeur-Driven Vehicle
                          </p>
                          <div className="inline-flex items-center gap-1 p-0.5 bg-[#E8DDD0] dark:bg-[#140B06] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm">
                            {(['USD', 'LKR'] as const).map((curr) => (
                              <button
                                key={curr}
                                type="button"
                                onClick={() => setTransferCurrency(curr)}
                                className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm transition-colors cursor-pointer ${
                                  transferCurrency === curr
                                    ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                                    : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                                }`}
                              >
                                {curr === 'USD' ? '$ USD' : 'LKR'}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {AIRPORT_TRANSFER_VEHICLES.map((vehicle) => {
                            const isSelected = transferVehicle === vehicle.id;
                            const rateUsd = vehicle.ratesUsd[transferAirportId];
                            const rateLkr = vehicle.ratesLkr[transferAirportId];
                            return (
                              <button
                                key={vehicle.id}
                                type="button"
                                onClick={() => setTransferVehicle(vehicle.id)}
                                className={`text-left rounded-sm overflow-hidden border transition-all cursor-pointer bg-[#FFFFFF] dark:bg-[#140B06] ${
                                  isSelected
                                    ? 'border-[#C89D54] ring-1 ring-[#C89D54]'
                                    : 'border-[#24150E]/15 dark:border-[#C89D54]/25 opacity-85 hover:opacity-100'
                                }`}
                              >
                                <div className="relative h-24 bg-[#170D08]">
                                  <FallbackImage
                                    src={vehicle.image}
                                    alt={vehicle.name}
                                    className="w-full h-full object-cover"
                                    containerClassName="w-full h-full"
                                  />
                                  <span className="absolute bottom-2 right-2 px-2 py-0.5 text-[11px] font-semibold bg-[#170D08]/88 text-[#E2C382] border border-[#C89D54]/40 rounded-sm tabular-nums">
                                    {transferCurrency === 'USD'
                                      ? `$${rateUsd} / trip`
                                      : `LKR ${rateLkr.toLocaleString()} / trip`}
                                  </span>
                                </div>
                                <div className="p-3">
                                  <p className="font-serif text-sm font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                                    {vehicle.name}
                                  </p>
                                  <p className="text-[11px] text-[#9D7635] dark:text-[#E2C382] font-medium mt-0.5">
                                    {vehicle.capacityLabel} ·{' '}
                                    <span className="tabular-nums">
                                      ${rateUsd} / LKR {rateLkr.toLocaleString()}
                                    </span>
                                  </p>
                                  <p className="text-[11px] text-[#563C2E] dark:text-[#E7D8C5]/75 mt-0.5">
                                    {vehicle.luggageNote}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Chauffeur Service Preview Strip */}
                      <div className="flex items-center gap-3.5 p-3 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm">
                        <div className="w-16 h-12 shrink-0 rounded-sm overflow-hidden bg-[#170D08] border border-[#C89D54]/30">
                          <FallbackImage
                            src={DEFAULT_IMAGES.airportTransferDriver}
                            alt="Uniformed Yaazh Empire Hotel Chauffeur"
                            className="w-full h-full object-cover object-top"
                            containerClassName="w-full h-full"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                            <span>Dedicated Uniformed Hotel Chauffeur Included</span>
                          </p>
                          <p className="text-[11px] text-[#563C2E] dark:text-[#E7D8C5]/78 mt-0.5">
                            Includes live flight arrival tracking, luggage assistance, chilled Ceylon water, and Wi-Fi onboard.
                          </p>
                        </div>
                      </div>

                      {/* Airport, Direction & Passengers */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="transfer-airport" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Airport or Arrival Hub
                          </label>
                          <select
                            id="transfer-airport"
                            value={transferAirportId}
                            onChange={(e) =>
                              setTransferAirportId(e.target.value as 'jaf' | 'cmb' | 'station')
                            }
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                          >
                            {AIRPORT_TRANSFER_AIRPORTS.map((airport) => (
                              <option key={airport.id} value={airport.id}>
                                {airport.name} ({airport.code})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="transfer-direction" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Journey Type
                          </label>
                          <select
                            id="transfer-direction"
                            value={transferDirection}
                            onChange={(e) =>
                              setTransferDirection(
                                e.target.value as
                                  | 'Airport Pickup → Hotel'
                                  | 'Hotel → Airport Drop-off'
                                  | 'Round-Trip Transfer'
                              )
                            }
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                          >
                            <option value="Airport Pickup → Hotel">Airport Pickup → Hotel</option>
                            <option value="Hotel → Airport Drop-off">Hotel → Airport Drop-off</option>
                            <option value="Round-Trip Transfer">Round-Trip Transfer (×2)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label htmlFor="transfer-date" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Transfer Date
                          </label>
                          <input
                            id="transfer-date"
                            type="date"
                            value={checkIn}
                            min={today}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] tabular-nums"
                          />
                        </div>
                        <div>
                          <label htmlFor="transfer-time" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Pickup Time
                          </label>
                          <input
                            id="transfer-time"
                            type="time"
                            value={pickupTime}
                            onChange={(e) => setPickupTime(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] tabular-nums"
                          />
                        </div>
                        <div>
                          <label htmlFor="transfer-passengers" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Tourists
                          </label>
                          <select
                            id="transfer-passengers"
                            value={transferPassengers}
                            onChange={(e) => setTransferPassengers(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                          >
                            <option>1 Tourist</option>
                            <option>2 Tourists</option>
                            <option>3 Tourists</option>
                            <option>4 Tourists</option>
                            <option>5–7 Tourists (Van)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="transfer-flight" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                          Flight Number / Arrival Time Notes (Optional)
                        </label>
                        <input
                          id="transfer-flight"
                          type="text"
                          value={flightNumber}
                          onChange={(e) => setFlightNumber(e.target.value)}
                          placeholder="e.g. FitsAir 8D 821 / UL 102"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                        />
                      </div>
                    </div>
                  )}

                  {bookingType === 'tour' && (
                    <div className="space-y-4">
                      {/* Destination Selector & Currency Toggle */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <p className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85">
                            Select Jaffna Destination &amp; Individual Guide
                          </p>
                          <div className="inline-flex items-center gap-1 p-0.5 bg-[#E8DDD0] dark:bg-[#140B06] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm">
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

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {JAFFNA_TOUR_PLACES.map((place) => {
                            const isSelected = tourPlaceId === place.id;
                            return (
                              <button
                                key={place.id}
                                type="button"
                                onClick={() => setTourPlaceId(place.id)}
                                className={`text-left rounded-sm overflow-hidden border transition-all cursor-pointer bg-[#FFFFFF] dark:bg-[#140B06] ${
                                  isSelected
                                    ? 'border-[#C89D54] ring-1 ring-[#C89D54]'
                                    : 'border-[#24150E]/15 dark:border-[#C89D54]/25 opacity-85 hover:opacity-100'
                                }`}
                              >
                                <div className="relative h-24 bg-[#170D08]">
                                  <FallbackImage
                                    src={place.image}
                                    alt={place.name}
                                    className="w-full h-full object-cover"
                                    containerClassName="w-full h-full"
                                  />
                                  <span className="absolute bottom-2 right-2 px-2 py-0.5 text-[11px] font-semibold bg-[#170D08]/88 text-[#E2C382] border border-[#C89D54]/40 rounded-sm tabular-nums">
                                    {tourCurrency === 'BOTH'
                                      ? `$${place.guide.feeUsd} · LKR ${place.guide.feeLkr.toLocaleString()}`
                                      : tourCurrency === 'USD'
                                        ? `$${place.guide.feeUsd} USD`
                                        : `LKR ${place.guide.feeLkr.toLocaleString()}`}
                                  </span>
                                </div>
                                <div className="p-3">
                                  <p className="font-serif text-sm font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                                    {place.name}
                                  </p>
                                  <p className="text-[11px] text-[#9D7635] dark:text-[#E2C382] font-medium mt-0.5 truncate">
                                    Guide: {place.guide.name}
                                  </p>
                                  <p className="text-[11px] text-[#563C2E] dark:text-[#E7D8C5]/75 mt-0.5 truncate">
                                    {place.duration} · {place.guide.languages.join(' / ')}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Selected Individual Guide Profile Card */}
                      <div className="flex items-start gap-3.5 p-3.5 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm">
                        <div className="w-11 h-11 rounded-full bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08] border border-[#C89D54]/50 flex items-center justify-center font-serif text-base font-semibold shrink-0">
                          {selectedTourPlace.guide.initials}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] flex items-center gap-1.5">
                            <UserCheck className="w-3.5 h-3.5 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                            <span>
                              Assigned Individual Guide: {selectedTourPlace.guide.name}
                            </span>
                          </p>
                          <p className="text-[11px] text-[#9D7635] dark:text-[#E2C382]">
                            {selectedTourPlace.guide.title} · {selectedTourPlace.guide.experienceYears} yrs experience ·{' '}
                            <span className="inline-flex items-center gap-1">
                              <Languages className="w-3 h-3 inline" />
                              {selectedTourPlace.guide.languages.join(', ')}
                            </span>
                          </p>
                          <p className="text-[11px] text-[#563C2E] dark:text-[#E7D8C5]/80 leading-relaxed">
                            {selectedTourPlace.guide.bio}
                          </p>
                        </div>
                      </div>

                      {/* Tour Date, Time Slot, Guests & Transport */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="tour-date" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Preferred Excursion Date
                          </label>
                          <input
                            id="tour-date"
                            type="date"
                            value={checkIn}
                            min={today}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] tabular-nums"
                          />
                        </div>
                        <div>
                          <label htmlFor="tour-time" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Departure Time Slot
                          </label>
                          <select
                            id="tour-time"
                            value={tourTimeSlot}
                            onChange={(e) => setTourTimeSlot(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                          >
                            <option>06:45 AM · Early Temple Pooja</option>
                            <option>07:30 AM · Morning</option>
                            <option>09:30 AM · Mid-Morning</option>
                            <option>03:30 PM · Afternoon</option>
                            <option>04:45 PM · Sunset Walk</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="tour-guests" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Travelers
                          </label>
                          <select
                            id="tour-guests"
                            value={tourGuests}
                            onChange={(e) => setTourGuests(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                          >
                            <option>1 Guest</option>
                            <option>2 Guests</option>
                            <option>3–4 Guests</option>
                            <option>5–7 Guests (Family Group)</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="tour-transport" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                            Hotel Transport Arrangement
                          </label>
                          <select
                            id="tour-transport"
                            value={tourTransport}
                            onChange={(e) =>
                              setTourTransport(
                                e.target.value as
                                  | 'Private Hotel A/C Car Included'
                                  | 'Executive Tourist Van'
                                  | 'Dedicated Guide Only'
                              )
                            }
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                          >
                            <option value="Private Hotel A/C Car Included">
                              Hotel A/C Sedan Arrangement
                            </option>
                            <option value="Executive Tourist Van">
                              Executive Tourist Van Arrangement
                            </option>
                            <option value="Dedicated Guide Only">
                              Meet Personal Guide On-Site
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="booking-name" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Guest Name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-email" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                        Email *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+94 77 ..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                      Special Requests (Airport transfer, dietary preferences, Nallur tour)
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Optional arrival notes..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                    />
                  </div>

                  {bookingType === 'stay' && selectedRoom && (
                    <div className="bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 p-4 sm:p-5 rounded-sm space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-16 aspect-[16/10] rounded-sm overflow-hidden bg-[#170D08] border border-[#C89D54]/30 shrink-0">
                            <FallbackImage
                              src={selectedRoom.image}
                              alt={selectedRoom.name}
                              className="w-full h-full object-cover"
                              containerClassName="w-full h-full"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-serif text-base font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                              {selectedRoom.name}
                            </p>
                            <p className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75 tabular-nums">
                              {stayCurrency === 'USD'
                                ? `$${selectedRoom.priceUsd.toLocaleString()} / night`
                                : `LKR ${selectedRoom.priceLkr.toLocaleString()} / night`}
                            </p>
                          </div>
                        </div>

                        {/* Currency Switcher */}
                        <div className="inline-flex items-center gap-1 p-0.5 bg-[#E8DDD0] dark:bg-[#140B06] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm">
                          {(['USD', 'LKR'] as const).map((curr) => (
                            <button
                              key={curr}
                              type="button"
                              onClick={() => setStayCurrency(curr)}
                              className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm transition-colors cursor-pointer ${
                                stayCurrency === curr
                                  ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                                  : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                              }`}
                            >
                              {curr === 'USD' ? '$ USD' : 'LKR'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#24150E]/10 dark:border-[#C89D54]/20 flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#563C2E] dark:text-[#E7D8C5]/85">
                            <Calendar className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382]" />
                            <span>Nights:</span>
                          </span>
                          <div className="inline-flex items-center border border-[#24150E]/18 dark:border-[#C89D54]/30 rounded-sm bg-[#FAF6F0] dark:bg-[#140B06]">
                            <button
                              type="button"
                              onClick={() => handleAdjustNights(-1)}
                              disabled={nights <= 1}
                              aria-label="Decrease nights"
                              className="w-8 h-8 flex items-center justify-center text-[#24150E] dark:text-[#FAF6F0] hover:text-[#9D7635] dark:hover:text-[#E2C382] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] tabular-nums">
                              {nights}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleAdjustNights(1)}
                              aria-label="Increase nights"
                              className="w-8 h-8 flex items-center justify-center text-[#24150E] dark:text-[#FAF6F0] hover:text-[#9D7635] dark:hover:text-[#E2C382] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75 tabular-nums hidden sm:inline">
                            {stayCurrency === 'USD'
                              ? `($${selectedRoom.priceUsd} × ${nights})`
                              : `(LKR ${selectedRoom.priceLkr.toLocaleString()} × ${nights})`}
                          </span>
                        </div>

                        <div className="text-right ml-auto space-y-1">
                          {activeFestival && (
                            <div className="space-y-0.5 pb-1 border-b border-[#24150E]/10 dark:border-[#C89D54]/20">
                              <div className="flex items-center justify-end gap-2 text-xs text-[#6E5343] dark:text-[#E7D8C5]/75">
                                <span>Original Price:</span>
                                <span className="line-through tabular-nums">
                                  {stayCurrency === 'USD'
                                    ? formatCurrencyUsd(originalTotalUsd)
                                    : `LKR ${originalTotalLkr.toLocaleString()}`}
                                </span>
                              </div>
                              <div className="flex items-center justify-end gap-2 text-xs font-medium text-[#1D6B44] dark:text-[#6EE7B7]">
                                <span>
                                  {activeFestival.name} ({activeFestival.discountPercent}% OFF):
                                </span>
                                <span className="tabular-nums">
                                  -{stayCurrency === 'USD'
                                    ? formatCurrencyUsd(discountUsd)
                                    : `LKR ${discountLkr.toLocaleString()}`}
                                </span>
                              </div>
                            </div>
                          )}

                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-[#6E5343] dark:text-[#E2C382]/80 block">
                              {activeFestival ? 'Final Discounted Total' : 'Estimated Total'}
                            </span>
                            <span className="font-serif text-xl font-semibold text-[#24150E] dark:text-[#FAF6F0] tabular-nums block leading-tight">
                              {stayCurrency === 'USD'
                                ? formatCurrencyUsd(totalEstimate)
                                : `LKR ${totalEstimateLkr.toLocaleString()}`}
                            </span>
                            <span className="text-[11px] text-[#9D7635] dark:text-[#E2C382]/85 tabular-nums">
                              {stayCurrency === 'USD'
                                ? `≈ LKR ${totalEstimateLkr.toLocaleString()}`
                                : `≈ ${formatCurrencyUsd(totalEstimate)} USD`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {bookingType === 'transfer' && (
                    <div className="bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 p-4 rounded-sm flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5 text-xs text-[#563C2E] dark:text-[#E7D8C5]/85 min-w-0">
                        <Plane className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                        <div className="min-w-0">
                          <p className="font-medium text-[#24150E] dark:text-[#FAF6F0] truncate">
                            {selectedVehicle.name} · {selectedAirport.code}
                          </p>
                          <p className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75 truncate">
                            {selectedAirport.distanceNote} · {transferDirection}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[11px] uppercase tracking-wider text-[#6E5343] dark:text-[#E2C382]/80 block">
                          Chauffeur Fare
                        </span>
                        <span className="font-serif text-xl font-semibold text-[#24150E] dark:text-[#FAF6F0] tabular-nums block leading-tight">
                          {transferCurrency === 'USD'
                            ? `$${totalTransferUsd.toLocaleString()}`
                            : `LKR ${totalTransferLkr.toLocaleString()}`}
                        </span>
                        <span className="text-[11px] text-[#9D7635] dark:text-[#E2C382]/85 tabular-nums">
                          {transferCurrency === 'USD'
                            ? `≈ LKR ${totalTransferLkr.toLocaleString()}`
                            : `≈ $${totalTransferUsd.toLocaleString()} USD`}
                        </span>
                      </div>
                    </div>
                  )}

                  {bookingType === 'tour' && (
                    <div className="bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 p-4 rounded-sm flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5 text-xs text-[#563C2E] dark:text-[#E7D8C5]/85 min-w-0">
                        <Compass className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                        <div className="min-w-0">
                          <p className="font-medium text-[#24150E] dark:text-[#FAF6F0] truncate">
                            {selectedTourPlace.name}
                          </p>
                          <p className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75 truncate">
                            Guide: {selectedTourPlace.guide.name} · {selectedTourPlace.duration}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[11px] uppercase tracking-wider text-[#6E5343] dark:text-[#E2C382]/80 block">
                          Individual Guide Fee
                        </span>
                        {tourCurrency === 'BOTH' ? (
                          <>
                            <span className="font-serif text-lg sm:text-xl font-semibold text-[#24150E] dark:text-[#FAF6F0] tabular-nums block leading-tight">
                              ${tourFeeUsd.toLocaleString()} USD · LKR {tourFeeLkr.toLocaleString()}
                            </span>
                            <span className="text-[11px] text-[#9D7635] dark:text-[#E2C382]/85">
                              USD &amp; LKR payable
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="font-serif text-xl font-semibold text-[#24150E] dark:text-[#FAF6F0] tabular-nums block leading-tight">
                              {tourCurrency === 'USD'
                                ? `$${tourFeeUsd.toLocaleString()} USD`
                                : `LKR ${tourFeeLkr.toLocaleString()}`}
                            </span>
                            <span className="text-[11px] text-[#9D7635] dark:text-[#E2C382]/85 tabular-nums">
                              {tourCurrency === 'USD'
                                ? `≈ LKR ${tourFeeLkr.toLocaleString()}`
                                : `≈ $${tourFeeUsd.toLocaleString()} USD`}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#4B3427] dark:text-[#E7D8C5] border border-[#24150E]/20 dark:border-[#C89D54]/30 rounded-sm cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm cursor-pointer disabled:opacity-60"
                    >
                      {submitting ? 'Saving...' : 'Confirm Request'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------- 3. Custom Hotel Photo Manager Modal -------------------- */
export interface CustomMediaState {
  logo: string | null;
  hero: string;
  about: string;
  rooms: Record<string, string>;
  dining: string;
}

interface PhotoManagerModalProps {
  isOpen: boolean;
  media: CustomMediaState;
  rooms: RoomItem[];
  onUpdateMedia: (next: CustomMediaState) => void;
  onResetMedia: () => void;
  onClose: () => void;
}

export function PhotoManagerModal({
  isOpen,
  media,
  rooms,
  onUpdateMedia,
  onResetMedia,
  onClose,
}: PhotoManagerModalProps) {
  const handleFileChange = (
    e: ChangeEvent<HTMLInputElement>,
    target: 'logo' | 'hero' | 'about' | 'dining' | string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (target === 'logo') {
        onUpdateMedia({ ...media, logo: dataUrl });
      } else if (target === 'hero') {
        onUpdateMedia({ ...media, hero: dataUrl });
      } else if (target === 'about') {
        onUpdateMedia({ ...media, about: dataUrl });
      } else if (target === 'dining') {
        onUpdateMedia({ ...media, dining: dataUrl });
      } else {
        onUpdateMedia({
          ...media,
          rooms: { ...media.rooms, [target]: dataUrl },
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#120A06]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Update Hotel Photographs"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] dark:bg-[#1B100A] text-[#24150E] dark:text-[#FAF6F0] max-w-2xl w-full rounded-sm overflow-hidden shadow-2xl border border-[#C89D54]/35 my-auto max-h-[88vh] flex flex-col"
          >
            <div className="bg-[#24150E] text-[#FAF6F0] px-6 py-4 flex items-center justify-between border-b border-[#C89D54]/25">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#E2C382]">
                  Hotel Media Library
                </p>
                <h3 className="font-serif text-xl font-semibold">
                  Upload Real Hotel & Room Photographs
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close media manager"
                className="w-9 h-9 text-[#FAF6F0]/80 hover:text-[#E2C382] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <p className="text-xs text-[#563C2E] dark:text-[#E7D8C5]/80 leading-relaxed">
                Replace any photograph below with your actual hotel or room photography. Uploaded images are stored locally in your browser.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {rooms.map((room) => (
                  <label
                    key={room.id}
                    className="flex items-center justify-between gap-3 p-3.5 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm cursor-pointer hover:border-[#C89D54] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                        {room.name}
                      </p>
                      <p className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75">
                        Click to upload room photo
                      </p>
                    </div>
                    <Upload className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, room.id)}
                      className="sr-only"
                    />
                  </label>
                ))}

                <label className="flex items-center justify-between gap-3 p-3.5 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm cursor-pointer hover:border-[#C89D54] transition-colors">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                      Hero Courtyard Banner
                    </p>
                    <p className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75">
                      Upload main hotel exterior
                    </p>
                  </div>
                  <Upload className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'hero')}
                    className="sr-only"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 p-3.5 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm cursor-pointer hover:border-[#C89D54] transition-colors">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                      Dining Room Showcase
                    </p>
                    <p className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75">
                      Upload restaurant photo
                    </p>
                  </div>
                  <Upload className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'dining')}
                    className="sr-only"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 p-3.5 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 rounded-sm cursor-pointer hover:border-[#C89D54] transition-colors">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                      Custom Hotel Logo
                    </p>
                    <p className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75">
                      {media.logo ? 'Custom logo active' : 'Upload PNG/SVG logo'}
                    </p>
                  </div>
                  <Upload className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] shrink-0" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'logo')}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="pt-4 border-t border-[#24150E]/12 dark:border-[#C89D54]/20 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onResetMedia}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E5343] dark:text-[#E7D8C5]/75 hover:text-[#9A2D24] dark:hover:text-red-300 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset to Default Photography
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF6F0] dark:text-[#170D08] bg-[#24150E] dark:bg-[#C89D54] hover:bg-[#3B2418] rounded-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const INITIAL_CUSTOM_MEDIA: CustomMediaState = {
  logo: null,
  hero: DEFAULT_IMAGES.hero,
  about: DEFAULT_IMAGES.about,
  rooms: {
    'royal-heritage-suite': DEFAULT_IMAGES.royalSuite,
    'deluxe-courtyard-room': DEFAULT_IMAGES.deluxeCourtyard,
    'premier-executive-suite': DEFAULT_IMAGES.premierExecutive,
  },
  dining: DEFAULT_IMAGES.dining,
};
