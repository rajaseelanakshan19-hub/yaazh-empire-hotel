import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, sendEmailVerification, signOut } from 'firebase/auth';
import { X, Calendar, LogOut, MailCheck, RefreshCw } from 'lucide-react';
import {
  auth,
  ReservationDoc,
  fetchUserReservations,
  cancelReservationRecord,
} from '../firebase';
import { TranslationPack } from '../i18n/translations';
import { USD_TO_LKR_RATE } from '../data/hotelData';

interface GuestBookingsModalProps {
  isOpen: boolean;
  user: User;
  t: TranslationPack['auth'];
  onClose: () => void;
  onBookNew: () => void;
}

export function GuestBookingsModal({
  isOpen,
  user,
  t,
  onClose,
  onBookNew,
}: GuestBookingsModalProps) {
  const [bookings, setBookings] = useState<ReservationDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [verificationMsg, setVerificationMsg] = useState('');

  useEffect(() => {
    if (!isOpen || !user.uid || !user.emailVerified) return;
    let active = true;
    setLoading(true);
    fetchUserReservations(user.uid)
      .then((items) => {
        if (active) setBookings(items);
      })
      .catch(() => {
        // ErrorBoundary / console handles structured FirestoreErrorInfo
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isOpen, user.uid, user.emailVerified]);

  const handleCancel = async (id: string) => {
    setCancellingId(id);
    try {
      await cancelReservationRecord(id);
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
      );
    } finally {
      setCancellingId(null);
    }
  };

  const handleResendVerification = async () => {
    try {
      await sendEmailVerification(user);
      setVerificationMsg(t.verificationSent);
    } catch {
      setVerificationMsg(t.errGeneric);
    }
  };

  const handleRefreshVerification = async () => {
    await user.reload();
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#120A06]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t.myReservations}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] dark:bg-[#1B100A] text-[#24150E] dark:text-[#FAF6F0] max-w-xl w-full rounded-sm overflow-hidden shadow-2xl border border-[#C89D54]/35 max-h-[88vh] flex flex-col"
          >
            <div className="bg-[#24150E] text-[#FAF6F0] px-6 py-5 flex items-center justify-between border-b border-[#C89D54]/25">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E2C382]">
                  {user.displayName || user.email}
                </p>
                <h3 className="font-serif text-2xl font-semibold mt-0.5">
                  {t.myReservations}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reservations"
                className="w-9 h-9 text-[#FAF6F0]/80 hover:text-[#E2C382] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              {!user.emailVerified && (
                <div className="p-4 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#C89D54]/45 rounded-sm space-y-3">
                  <div className="flex items-start gap-2.5">
                    <MailCheck className="w-5 h-5 text-[#9D7635] dark:text-[#E2C382] shrink-0 mt-0.5" />
                    <p className="text-xs text-[#4B3427] dark:text-[#E7D8C5]/85 leading-relaxed">
                      {t.verifyEmailBanner}
                    </p>
                  </div>
                  {verificationMsg && (
                    <p className="text-xs font-medium text-[#7C5B24] dark:text-[#E2C382]">{verificationMsg}</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      className="px-3.5 py-1.5 text-xs font-semibold bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08] rounded-sm cursor-pointer"
                    >
                      {t.resendVerification}
                    </button>
                    <button
                      type="button"
                      onClick={handleRefreshVerification}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold border border-[#24150E]/20 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      {t.refreshStatus}
                    </button>
                  </div>
                </div>
              )}

              {loading ? (
                <p className="text-sm text-[#563C2E] dark:text-[#E7D8C5]/80 text-center py-8">{t.loadingStays}</p>
              ) : bookings.length === 0 ? (
                <div className="text-center py-8 space-y-3">
                  <Calendar className="w-8 h-8 text-[#9D7635] dark:text-[#E2C382] mx-auto opacity-75" />
                  <p className="text-sm text-[#563C2E] dark:text-[#E7D8C5]/80">{t.noStaysYet}</p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookNew();
                    }}
                    className="px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] to-[#C89D54] rounded-sm cursor-pointer"
                  >
                    {t.bookFirstStay}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/12 dark:border-[#C89D54]/25 p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#9D7635] dark:text-[#E2C382] font-semibold tabular-nums">
                          {b.referenceCode} · {b.status === 'cancelled' ? t.statusCancelled : t.statusRequested}
                        </p>
                        <h4 className="font-serif text-lg font-semibold text-[#24150E] dark:text-[#FAF6F0] mt-0.5">
                          {b.roomName}
                        </h4>
                        <p className="text-xs text-[#563C2E] dark:text-[#E7D8C5]/75 tabular-nums mt-0.5">
                          {b.bookingType === 'transfer' || b.bookingType === 'tour'
                            ? `${b.checkIn} · ${b.checkOut} · ${b.guests}`
                            : `${b.checkIn} ${b.bookingType === 'stay' ? `→ ${b.checkOut}` : ''} · ${b.guests}`}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {(b.bookingType === 'stay' ||
                          b.bookingType === 'transfer' ||
                          b.bookingType === 'tour') && (
                          <div className="text-right">
                            <span className="font-serif text-lg font-semibold text-[#24150E] dark:text-[#E2C382] tabular-nums block leading-tight">
                              ${b.estimatedTotalUsd.toLocaleString()}
                            </span>
                            {(b.bookingType === 'transfer' || b.bookingType === 'tour') && (
                              <span className="text-[11px] text-[#6E5343] dark:text-[#E7D8C5]/75 tabular-nums">
                                LKR {(b.estimatedTotalUsd * USD_TO_LKR_RATE).toLocaleString()}
                              </span>
                            )}
                          </div>
                        )}
                        {b.status === 'requested' && (
                          <button
                            type="button"
                            disabled={cancellingId === b.id}
                            onClick={() => handleCancel(b.id)}
                            className="px-3 py-1.5 text-xs font-medium text-[#9A2D24] dark:text-red-300 border border-[#9A2D24]/30 dark:border-red-400/35 hover:bg-[#9A2D24]/10 dark:hover:bg-red-950/50 rounded-sm cursor-pointer disabled:opacity-50"
                          >
                            {t.cancelStay}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-[#F4ECE1] dark:bg-[#140B06] border-t border-[#24150E]/10 dark:border-[#C89D54]/20 flex items-center justify-between">
              <span className="text-xs text-[#563C2E] dark:text-[#E7D8C5]/75 truncate max-w-[240px]">
                {user.email}
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  signOut(auth);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#24150E] dark:text-[#FAF6F0] border border-[#24150E]/20 dark:border-[#C89D54]/30 hover:border-[#9A2D24] hover:text-[#9A2D24] dark:hover:border-red-400 dark:hover:text-red-300 rounded-sm transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.signOut}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
