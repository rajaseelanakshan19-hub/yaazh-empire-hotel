import { FormEvent, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  Star,
  Quote,
  MapPin,
  CheckCircle2,
  Trash2,
  Send,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import {
  DEFAULT_REVIEWS,
  ROOMS_DATA,
  ReviewItem,
} from '../data/hotelData';
import {
  createGuestReview,
  deleteGuestReview,
  fetchPublishedReviews,
  GuestReviewDoc,
} from '../firebase';
import { HeritageDivider } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

interface ReviewsSectionProps {
  user: User | null;
  t: TranslationPack['reviews'];
}

const LOCAL_REVIEWS_KEY = 'yaazh_empire_local_reviews_v1';

const STAY_TYPE_OPTIONS = [
  ...ROOMS_DATA.map((r) => r.name),
  'Yaazh Royal Dining Room',
  'Hotel Stay & Hospitality',
];

function getInitials(name: string): string {
  const parts = name
    .replace(/Dr\.|Mr\.|Mrs\.|Ms\./gi, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'Y';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatFirestoreDate(docItem: GuestReviewDoc): string {
  try {
    const date = docItem.createdAt?.toDate?.();
    if (date) {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    }
  } catch {
    // ignore
  }
  return 'Recent Guest';
}

export function ReviewsSection({ user, t }: ReviewsSectionProps) {
  const [cloudReviews, setCloudReviews] = useState<ReviewItem[]>([]);
  const [localReviews, setLocalReviews] = useState<ReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_REVIEWS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [guestName, setGuestName] = useState(
    user?.displayName || user?.email?.split('@')[0] || ''
  );
  const [guestLocation, setGuestLocation] = useState('');
  const [stayType, setStayType] = useState(STAY_TYPE_OPTIONS[0]);
  const [comment, setComment] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (user?.displayName && !guestName) {
      setGuestName(user.displayName);
    }
  }, [user?.displayName, guestName]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(localReviews));
    } catch {
      // ignore
    }
  }, [localReviews]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    fetchPublishedReviews()
      .then((docs) => {
        if (!active) return;
        const mapped: ReviewItem[] = docs.map((d) => ({
          id: d.id,
          userId: d.userId,
          guestName: d.guestName,
          guestLocation: d.guestLocation,
          stayType: d.stayType,
          rating: d.rating,
          comment: d.comment,
          dateLabel: formatFirestoreDate(d),
          isFeatured: false,
        }));
        setCloudReviews(mapped);
      })
      .catch(() => {
        // handled cleanly; curated 5-star reviews remain displayed
      });
    return () => {
      active = false;
    };
  }, [user]);

  const allReviews = useMemo(() => {
    const merged = [...cloudReviews, ...localReviews, ...DEFAULT_REVIEWS];
    const seen = new Set<string>();
    return merged.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [cloudReviews, localReviews]);

  const averageRating = useMemo(() => {
    if (allReviews.length === 0) return '5.0';
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / allReviews.length).toFixed(1);
  }, [allReviews]);

  const displayedRating = hoverRating ?? rating;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const trimmedName = guestName.trim() || user?.displayName || 'Yaazh Guest';
    const trimmedLocation = guestLocation.trim() || 'Jaffna Guest';
    const trimmedComment = comment.trim();

    if (trimmedComment.length < 5) {
      setErrorMessage(t.errCommentShort);
      return;
    }

    setSubmitting(true);
    try {
      if (user && user.emailVerified) {
        const created = await createGuestReview({
          guestName: trimmedName,
          guestLocation: trimmedLocation,
          stayType,
          rating,
          comment: trimmedComment,
        });
        if (created) {
          const item: ReviewItem = {
            id: created.id,
            userId: created.userId,
            guestName: created.guestName,
            guestLocation: created.guestLocation,
            stayType: created.stayType,
            rating: created.rating,
            comment: created.comment,
            dateLabel: 'Just Published',
            isFeatured: false,
          };
          setCloudReviews((prev) => [item, ...prev]);
          setSuccessMessage(t.publishedSuccess);
        }
      } else {
        const localItem: ReviewItem = {
          id: `local_${Date.now()}`,
          userId: user?.uid || 'local-guest',
          guestName: trimmedName.slice(0, 80),
          guestLocation: trimmedLocation.slice(0, 80),
          stayType: stayType.slice(0, 80),
          rating,
          comment: trimmedComment.slice(0, 600),
          dateLabel: 'Preview Review',
          isFeatured: false,
        };
        setLocalReviews((prev) => [localItem, ...prev]);
        setSuccessMessage(t.verifyToSyncNotice);
      }

      setComment('');
      setRating(5);
    } catch {
      setErrorMessage(t.errGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (review: ReviewItem) => {
    if (!review.id) return;
    if (review.id.startsWith('local_')) {
      setLocalReviews((prev) => prev.filter((item) => item.id !== review.id));
      return;
    }
    if (!user?.emailVerified || review.userId !== user.uid) return;

    setDeletingId(review.id);
    try {
      await deleteGuestReview(review.id);
      setCloudReviews((prev) => prev.filter((item) => item.id !== review.id));
    } catch {
      // handled in firebase.ts
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#FAF6F0] dark:bg-[#170D08] text-[#24150E] dark:text-[#FAF6F0] relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        {/* Section Heading & Live 5-Star Summary */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#9D7635] dark:text-[#E2C382] font-semibold mb-3">
              {t.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#24150E] dark:text-[#FAF6F0] leading-[1.12] [text-wrap:balance]">
              {t.title}
            </h2>
            <div className="my-5 flex justify-start">
              <HeritageDivider tone="dark" className="justify-start" />
            </div>
            <p className="text-[15px] sm:text-base text-[#5E4A3E] dark:text-[#E7D8C5]/80 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* 5-Star Excellence Summary Box */}
          <div className="bg-white dark:bg-[#24150E] border border-[#C89D54]/30 rounded-sm px-6 py-5 shadow-[0_12px_36px_rgba(36,21,14,0.06)] flex items-center gap-5 shrink-0">
            <div className="text-center pr-5 border-r border-[#C89D54]/25">
              <span className="font-serif text-4xl font-semibold text-[#24150E] dark:text-[#E2C382] tabular-nums block leading-none">
                {averageRating}
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#9D7635] dark:text-[#C89D54] font-semibold mt-1.5 block">
                / 5.0
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1.5" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-[#C89D54] text-[#C89D54]"
                    strokeWidth={1.6}
                  />
                ))}
              </div>
              <p className="text-sm font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                {t.averageLabel}
              </p>
              <p className="text-xs text-[#5E4A3E] dark:text-[#E7D8C5]/75 mt-0.5 tabular-nums">
                {allReviews.length} {t.totalReviewsSuffix} · {t.verifiedBadge}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main 2-Column Content: Published 5-Star Reviews + Write a Review Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Guest Reviews Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {allReviews.map((review, index) => {
              const isOwnReview =
                Boolean(review.userId) &&
                (review.userId === user?.uid || review.id.startsWith('local_'));

              return (
                <motion.article
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(index * 0.06, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-white dark:bg-[#24150E] border border-[#C89D54]/25 rounded-sm p-6 sm:p-7 shadow-[0_10px_32px_rgba(36,21,14,0.05)] hover:shadow-[0_18px_42px_rgba(36,21,14,0.09)] hover:border-[#C89D54]/55 transition-all duration-300 flex flex-col justify-between relative group"
                >
                  <div>
                    {/* Top Row: Stars & Quote Icon */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating
                                ? 'fill-[#C89D54] text-[#C89D54]'
                                : 'text-[#24150E]/20 dark:text-[#FAF6F0]/20'
                            }`}
                            strokeWidth={1.6}
                          />
                        ))}
                      </div>
                      <Quote
                        className="w-5 h-5 text-[#C89D54]/40 group-hover:text-[#C89D54]/75 transition-colors"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Stay / Experience Tag */}
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9D7635] dark:text-[#E2C382] mb-2.5">
                      {review.stayType}
                    </p>

                    {/* Comment Body */}
                    <p className="text-sm text-[#24150E]/88 dark:text-[#FAF6F0]/88 leading-relaxed">
                      “{review.comment}”
                    </p>
                  </div>

                  {/* Guest Author Footer */}
                  <div className="mt-6 pt-4 border-t border-[#24150E]/10 dark:border-[#C89D54]/20 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-sm bg-[#24150E] dark:bg-[#170D08] border border-[#C89D54]/40 text-[#E2C382] font-serif font-semibold text-sm flex items-center justify-center shrink-0">
                        {getInitials(review.guestName)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif text-base font-semibold text-[#24150E] dark:text-[#FAF6F0] truncate">
                          {review.guestName}
                        </p>
                        <p className="text-xs text-[#5E4A3E] dark:text-[#E7D8C5]/75 flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 text-[#C89D54] shrink-0" />
                          <span className="truncate">{review.guestLocation}</span>
                          <span aria-hidden="true">·</span>
                          <span className="shrink-0">{review.dateLabel}</span>
                        </p>
                      </div>
                    </div>

                    {isOwnReview && (
                      <button
                        type="button"
                        onClick={() => handleDelete(review)}
                        disabled={deletingId === review.id}
                        aria-label={t.deleteReview}
                        title={t.deleteReview}
                        className="p-2 text-[#5E4A3E]/70 dark:text-[#E7D8C5]/70 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-sm transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Right Column: Interactive Write-a-Review Composer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#24150E] text-[#FAF6F0] border border-[#C89D54]/35 rounded-sm p-7 sm:p-8 shadow-[0_24px_60px_rgba(23,13,8,0.22)] sticky top-28"
          >
            <div className="flex items-center gap-2 text-[#E2C382] text-xs uppercase tracking-[0.2em] font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.verifiedBadge}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF6F0]">
              {t.formTitle}
            </h3>
            <p className="text-sm text-[#FAF6F0]/75 mt-2 leading-relaxed">
              {t.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Interactive Star Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E2C382]">
                    {t.ratingLabel}
                  </label>
                  <span className="text-xs text-[#E2C382]/90 font-medium">
                    {t.ratingLabels[displayedRating - 1]}
                  </span>
                </div>
                <div
                  className="flex items-center gap-2 bg-[#170D08]/75 border border-[#C89D54]/25 rounded-sm px-4 py-3"
                  onMouseLeave={() => setHoverRating(null)}
                >
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const active = starValue <= displayedRating;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        onMouseEnter={() => setHoverRating(starValue)}
                        aria-label={`Rate ${starValue} out of 5 stars`}
                        className="p-1 transition-transform duration-150 hover:scale-115 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded-sm"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            active
                              ? 'fill-[#E2C382] text-[#E2C382]'
                              : 'text-[#FAF6F0]/25 hover:text-[#E2C382]/60'
                          }`}
                          strokeWidth={1.6}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Name & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="review-guest-name"
                    className="block text-xs font-medium text-[#FAF6F0]/80 mb-1.5"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="review-guest-name"
                    type="text"
                    required
                    maxLength={80}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="S. Rajaratnam"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#170D08]/75 border border-[#C89D54]/25 rounded-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 focus:outline-none focus:border-[#E2C382] transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="review-guest-location"
                    className="block text-xs font-medium text-[#FAF6F0]/80 mb-1.5"
                  >
                    {t.locationLabel}
                  </label>
                  <input
                    id="review-guest-location"
                    type="text"
                    maxLength={80}
                    value={guestLocation}
                    onChange={(e) => setGuestLocation(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#170D08]/75 border border-[#C89D54]/25 rounded-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 focus:outline-none focus:border-[#E2C382] transition-colors"
                  />
                </div>
              </div>

              {/* Suite / Experience Select */}
              <div>
                <label
                  htmlFor="review-stay-type"
                  className="block text-xs font-medium text-[#FAF6F0]/80 mb-1.5"
                >
                  {t.stayTypeLabel}
                </label>
                <select
                  id="review-stay-type"
                  value={stayType}
                  onChange={(e) => setStayType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#170D08] border border-[#C89D54]/25 rounded-sm text-[#FAF6F0] focus:outline-none focus:border-[#E2C382] transition-colors"
                >
                  {STAY_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#170D08] text-[#FAF6F0]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Review Comment Textarea */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="review-comment"
                    className="block text-xs font-medium text-[#FAF6F0]/80"
                  >
                    {t.commentLabel}
                  </label>
                  <span className="text-[11px] text-[#FAF6F0]/55 tabular-nums">
                    {comment.length} / 600
                  </span>
                </div>
                <textarea
                  id="review-comment"
                  required
                  rows={4}
                  minLength={5}
                  maxLength={600}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.commentPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#170D08]/75 border border-[#C89D54]/25 rounded-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 focus:outline-none focus:border-[#E2C382] transition-colors resize-none"
                />
              </div>

              {/* Status Alerts */}
              {errorMessage && (
                <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-sm bg-red-950/65 border border-red-400/35 text-xs text-red-100">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-300 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-sm bg-[#C89D54]/15 border border-[#C89D54]/45 text-xs text-[#E2C382]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#E2C382] mt-0.5" />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 inline-flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm shadow-[0_8px_24px_rgba(200,157,84,0.28)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? t.submitting : t.submitBtn}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
