import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Clock,
  MapPin,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import {
  createFileRoute,
  Link,
} from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { tours as staticTours } from "#/data/tours";
import { TourBookingCard } from "#/components/tours/TourBookingCard";
import { TourItinerary } from "#/components/tours/TourItinerary";
import { TourReviews } from "#/components/tours/TourReviews";
import { getTour, type Tour } from "#/lib/tours";

function TourDetailsPage() {
  const { tourId } = Route.useParams();

  const [tour, setTour] = useState<Tour | null>(() => {
    const found = staticTours.find((item) => item.id === tourId);
    return found ? (found as unknown as Tour) : null;
  });

  const [loading, setLoading] = useState(!tour);
  const [error, setError] = useState<string | null>(null);

  const fetchTourData = async () => {
    try {
      setLoading(!tour);
      setError(null);
      const data = await getTour(tourId);
      setTour(data);
    } catch (err) {
      if (!tour) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load tour details",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTourData();
  }, [tourId]);

  if (loading && !tour) {
    return (
      <MarketingLayout>
        <main className="min-h-screen bg-slate-50 pt-20">
          <Container>
            <div className="py-16 text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-700" />
              <p className="mt-4 text-sm text-slate-500">
                Loading travel experience...
              </p>
            </div>
          </Container>
        </main>
      </MarketingLayout>
    );
  }

  if (error && !tour) {
    return (
      <MarketingLayout>
        <main className="min-h-screen bg-slate-50 pt-20">
          <Container>
            <div className="mx-auto max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm my-16">
              <h1 className="text-xl font-bold text-slate-900">
                Tour Not Found
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                {error}
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={fetchTourData}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                >
                  <RefreshCw className="h-4 w-4" />
                  Retry
                </button>
                <Link
                  to="/tours"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Back to tours
                </Link>
              </div>
            </div>
          </Container>
        </main>
      </MarketingLayout>
    );
  }

  if (!tour) return null;

  const durationDays = tour.durationDays ?? tour.duration ?? 1;
  const rating = Number(tour.rating ?? 0).toFixed(1);
  const reviews = tour.reviewCount ?? tour.reviews ?? 0;
  const image = tour.imageUrl ?? tour.image ?? "https://images.unsplash.com/photo-1548013146-72479768bada";

  const includedItems: string[] = Array.isArray(tour.includedItems)
    ? tour.includedItems.map((i) => i.item)
    : Array.isArray((tour as any).included)
      ? (tour as any).included
      : [];

  const excludedItems: string[] = Array.isArray(tour.excludedItems)
    ? tour.excludedItems.map((i) => i.item)
    : Array.isArray((tour as any).excluded)
      ? (tour as any).excluded
      : [];

  const itineraryItems = tour.itinerary ?? [];

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20">
        <Container>
          {/* Breadcrumb */}
          <div className="py-6">
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to tours
            </Link>
          </div>

          {/* Hero */}
          <section className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative min-h-[320px] lg:min-h-[500px]">
                <img
                  src={image}
                  alt={tour.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold capitalize text-teal-700">
                  {tour.category.toLowerCase()}
                </span>

                <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {tour.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-teal-600" />
                    {tour.destination}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-current text-amber-400" />
                    <strong className="text-slate-900">{rating}</strong>
                    ({reviews} {reviews === 1 ? "review" : "reviews"})
                  </span>
                </div>

                <p className="mt-6 leading-7 text-slate-600">
                  {tour.longDescription || tour.description}
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <Clock className="h-5 w-5 text-teal-700" />

                    <p className="mt-2 text-xs text-slate-500">Duration</p>

                    <p className="text-sm font-semibold text-slate-900">
                      {durationDays} {durationDays === 1 ? "day" : "days"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <Users className="h-5 w-5 text-teal-700" />

                    <p className="mt-2 text-xs text-slate-500">Group size</p>

                    <p className="text-sm font-semibold text-slate-900">
                      {tour.groupSize ?? "2-12 travelers"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Main content */}
          <div className="grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="space-y-10">
              {/* About */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-slate-900">
                  About this experience
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  {tour.longDescription || tour.description}
                </p>

                {tour.difficulty && (
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-slate-900">
                      Difficulty
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      {tour.difficulty}
                    </p>
                  </div>
                )}
              </section>

              {/* Itinerary */}
              {itineraryItems.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <TourItinerary itinerary={itineraryItems} />
                </section>
              )}

              {/* Included / excluded */}
              {(includedItems.length > 0 || excludedItems.length > 0) && (
                <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="grid gap-8 sm:grid-cols-2">
                    {includedItems.length > 0 && (
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">
                          What's included
                        </h2>

                        <ul className="mt-5 space-y-3">
                          {includedItems.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex gap-3 text-sm text-slate-600"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {excludedItems.length > 0 && (
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">
                          Not included
                        </h2>

                        <ul className="mt-5 space-y-3">
                          {excludedItems.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex gap-3 text-sm text-slate-600"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Provider */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  Your local experience provider
                </h2>

                <div className="mt-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-lg font-bold text-teal-700">
                    {tour.agency?.name?.slice(0, 2).toUpperCase() ?? "ET"}
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      {tour.agency?.name ?? "EthioTravel Verified Partner"}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {tour.agency?.location ?? "Local tourism provider · Ethiopia"}
                    </p>
                  </div>
                </div>

                {tour.agency?.description && (
                  <p className="mt-4 text-sm text-slate-600 leading-6 border-t border-slate-100 pt-4">
                    {tour.agency.description}
                  </p>
                )}
              </section>

              {/* Customer Reviews & Ratings */}
              <TourReviews
                tourId={tour.id}
                initialRating={Number(tour.rating ?? 0)}
                initialReviewCount={tour.reviewCount ?? 0}
                onRatingUpdate={(newRating, newCount) => {
                  setTour((prev) =>
                    prev
                      ? {
                          ...prev,
                          rating: newRating,
                          reviewCount: newCount,
                        }
                      : null,
                  );
                }}
              />
            </div>

            {/* Booking Card Sidebar */}
            <TourBookingCard tour={tour} />
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute(
  "/tours/$tourId/",
)({
  component: TourDetailsPage,
});
