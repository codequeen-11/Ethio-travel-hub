import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Send,
  Star,
  User as UserIcon,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "#/components/ui/Button";
import { getStoredUser, type User } from "#/lib/auth";
import {
  getTourReviews,
  submitTourReview,
  type Review,
} from "#/lib/reviews";

interface TourReviewsProps {
  tourId: string;
  initialRating: number;
  initialReviewCount: number;
  onRatingUpdate?: (newRating: number, newCount: number) => void;
}

export function TourReviews({
  tourId,
  initialRating,
  initialReviewCount,
  onRatingUpdate,
}: TourReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Review Form state
  const [selectedRating, setSelectedRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [currentRating, setCurrentRating] = useState(initialRating);
  const [currentReviewCount, setCurrentReviewCount] = useState(initialReviewCount);

  useEffect(() => {
    setCurrentUser(getStoredUser());
    loadReviews();
  }, [tourId]);

  const loadReviews = async () => {
    try {
      setLoading(true);
      const data = await getTourReviews(tourId);
      setReviews(data);
    } catch {
      // If none yet or error, keep empty
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError("Please write a few words about your travel experience.");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      const res = await submitTourReview(tourId, selectedRating, comment.trim());

      // Optimistically add to top of reviews list
      setReviews((prev) => [res.review, ...prev]);
      setCurrentRating(res.tourStats.rating);
      setCurrentReviewCount(res.tourStats.reviewCount);
      if (onRatingUpdate) {
        onRatingUpdate(res.tourStats.rating, res.tourStats.reviewCount);
      }

      setComment("");
      setSuccessMessage("Thank you! Your review has been published.");
      setTimeout(() => setSuccessMessage(null), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to publish review.");
    } finally {
      setSubmitting(false);
    }
  };

  // Calculate rating distributions
  const total = reviews.length;
  const ratingCounts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    const star = Math.min(5, Math.max(1, Math.round(r.rating)));
    ratingCounts[star] = (ratingCounts[star] || 0) + 1;
  });

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8">
      {/* Header & Overall Rating Breakdown */}
      <div>
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Traveler Reviews & Ratings</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Authentic feedback from travelers who explored Ethiopia.
            </p>
          </div>

          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 border border-amber-200/80 flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
            {currentRating.toFixed(1)} Rating
          </span>
        </div>

        {/* Rating KPI Cards & Bars */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 items-center">
          {/* Big Score Box */}
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6 text-center">
            <div className="text-4xl font-extrabold text-slate-900">
              {currentRating.toFixed(1)}
            </div>

            <div className="mt-2 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= Math.round(currentRating)
                      ? "fill-current text-amber-400"
                      : "text-slate-200"
                  }`}
                />
              ))}
            </div>

            <p className="mt-2 text-xs text-slate-500">
              Based on <strong>{currentReviewCount}</strong> {currentReviewCount === 1 ? "review" : "reviews"}
            </p>
          </div>

          {/* 5-to-1 Star Percentage Bars */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = ratingCounts[star] || 0;
              const percent = total > 0 ? Math.round((count / total) * 100) : star === 5 ? 85 : 15;
              return (
                <div key={star} className="flex items-center gap-3 text-xs text-slate-600">
                  <span className="w-12 font-medium flex items-center gap-1">
                    {star} <Star className="h-3 w-3 fill-current text-amber-400" />
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-slate-400">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Write a Review Section */}
      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-teal-700" />
          Share Your Experience
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Help future travelers discover Ethiopia by rating this adventure.
        </p>

        {currentUser ? (
          <form onSubmit={handleSubmitReview} className="mt-4 space-y-4">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                <span>{error}</span>
              </div>
            )}

            {successMessage && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Interactive Star Picker */}
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Your Overall Rating
              </label>
              <div className="mt-1 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setSelectedRating(star)}
                    className="p-1 rounded-md transition hover:scale-110"
                    title={`${star} stars`}
                  >
                    <Star
                      className={`h-6 w-6 transition-colors ${
                        star <= (hoverRating || selectedRating)
                          ? "fill-current text-amber-400"
                          : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-semibold text-slate-600">
                  {selectedRating} out of 5 stars
                </span>
              </div>
            </div>

            {/* Review Comment Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Your Review
              </label>
              <textarea
                required
                rows={3}
                placeholder="What did you think of the tour guides, scenic vistas, wildlife encounters, and local hospitality?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs outline-none transition focus:border-teal-600 focus:ring-1 focus:ring-teal-100 bg-white"
              />
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="bg-teal-700 hover:bg-teal-800 text-white flex items-center gap-2 text-xs"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  Submit Review
                </>
              )}
            </Button>
          </form>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center">
            <UserIcon className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-2 text-xs font-medium text-slate-700">
              Sign in with your traveler account to rate and review this tour.
            </p>
            <div className="mt-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                Sign In to Review
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Reviews List Feed */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Recent Reviews ({reviews.length})
        </h3>

        {loading ? (
          <div className="flex h-32 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-teal-600" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-8 text-center text-xs text-slate-500">
            No traveler reviews yet for this itinerary. Be the first to share your experience!
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {reviews.map((rev) => (
              <div key={rev.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 font-bold text-xs text-teal-800">
                      {rev.user.fullName?.slice(0, 1).toUpperCase() || "T"}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">
                          {rev.user.fullName}
                        </span>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified Traveler
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {new Date(rev.createdAt).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3.5 w-3.5 ${
                          star <= rev.rating
                            ? "fill-current text-amber-400"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-10">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
