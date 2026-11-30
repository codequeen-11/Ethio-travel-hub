import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  Minus,
  Plus,
  Users,
} from "lucide-react";
import {
  createFileRoute,
  Link,
  useNavigate,
} from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { tours as staticTours } from "#/data/tours";
import { getTour, type Tour } from "#/lib/tours";
import { formatPrice, useCurrency, convertUSD } from "#/lib/currency";

function BookingPage() {
  const navigate = useNavigate();
  const { tourId } = Route.useParams();

  const [tour, setTour] = useState<Tour | null>(() => {
    const found = staticTours.find((item) => item.id === tourId);
    return found ? (found as unknown as Tour) : null;
  });

  const [currency] = useCurrency();
  const [loading, setLoading] = useState(!tour);
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState("");

  useEffect(() => {
    let isMounted = true;
    async function loadTour() {
      try {
        const data = await getTour(tourId);
        if (isMounted) setTour(data);
      } catch {
        // Fall back to static tour if available
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadTour();
    return () => {
      isMounted = false;
    };
  }, [tourId]);

  const price = Number(tour?.price ?? 0);
  const total = useMemo(() => price * travelers, [price, travelers]);

  const increaseTravelers = () => {
    setTravelers((current) => Math.min(current + 1, 12));
  };

  const decreaseTravelers = () => {
    setTravelers((current) => Math.max(current - 1, 1));
  };

  if (loading && !tour) {
    return (
      <MarketingLayout>
        <main className="min-h-screen bg-slate-50 pt-24 text-center">
          <div className="py-20">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-700" />
            <p className="mt-4 text-sm text-slate-500">Preparing booking...</p>
          </div>
        </main>
      </MarketingLayout>
    );
  }

  if (!tour) {
    return (
      <MarketingLayout>
        <main className="min-h-screen bg-slate-50 pt-24">
          <Container>
            <div className="mx-auto max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm my-16">
              <h1 className="text-xl font-bold text-slate-900">Tour Not Found</h1>
              <p className="mt-2 text-sm text-slate-500">
                Could not find the travel experience to book.
              </p>
              <Link
                to="/tours"
                className="mt-6 inline-block rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
              >
                Back to tours
              </Link>
            </div>
          </Container>
        </main>
      </MarketingLayout>
    );
  }

  const image = tour.imageUrl ?? tour.image ?? "https://images.unsplash.com/photo-1548013146-72479768bada";

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-24">
        <Container>
          {/* Back button */}
          <Link
            to="/tours/$tourId"
            params={{ tourId }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to tour
          </Link>

          <div className="py-8">
            <div className="mb-8">
              <p className="text-sm font-medium text-teal-700">
                Book your experience
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Plan your trip
              </h1>

              <p className="mt-3 max-w-2xl text-slate-600">
                Choose your travel date and number of travelers to continue your booking.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
              {/* Form */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Your trip
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Tell us when you're planning to travel.
                  </p>
                </div>

                {/* Date */}
                <div className="mt-8">
                  <label
                    htmlFor="travel-date"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    Travel date
                  </label>

                  <div className="relative mt-2">
                    <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                    <input
                      id="travel-date"
                      type="date"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>
                </div>

                {/* Travelers */}
                <div className="mt-8 border-t border-slate-100 pt-8">
                  <label className="block text-sm font-semibold text-slate-900">
                    Number of travelers
                  </label>

                  <p className="mt-1 text-sm text-slate-500">
                    Ages 12 and above. Up to 12 travelers per booking.
                  </p>

                  <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                        <Users className="h-5 w-5" />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          Travelers
                        </p>
                        <p className="text-xs text-slate-500">
                          ${price} per person
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={decreaseTravelers}
                        disabled={travelers <= 1}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <span className="w-8 text-center text-base font-semibold text-slate-900">
                        {travelers}
                      </span>

                      <button
                        type="button"
                        onClick={increaseTravelers}
                        disabled={travelers >= 12}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <Button
                  className="mt-8 w-full sm:w-auto"
                  disabled={!date}
                  onClick={() =>
                    navigate({
                      to: "/tours/$tourId/payment",
                      params: { tourId },
                      search: {
                        date,
                        travelers,
                      },
                    })
                  }
                >
                  Continue to payment
                </Button>
              </section>

              {/* Summary sidebar */}
              <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={image}
                    alt={tour.title}
                    className="h-48 w-full object-cover"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                    Your tour
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {tour.title}
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    {tour.destination}
                  </p>
                </div>

                <div className="my-6 border-t border-slate-100" />

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Price per traveler</span>
                    <span className="font-medium text-slate-900">{formatPrice(price, currency)}</span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Travelers</span>
                    <span className="font-medium text-slate-900">{travelers}</span>
                  </div>

                  {date && (
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Date</span>
                      <span className="font-medium text-slate-900">{date}</span>
                    </div>
                  )}
                </div>

                <div className="my-6 border-t border-slate-100" />

                <div className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="font-semibold text-slate-900">Total</span>
                    <span className="text-2xl font-bold text-slate-900">
                      {formatPrice(total, currency)}
                    </span>
                  </div>
                  <p className="text-right text-xs text-slate-400">
                    {currency === "USD"
                      ? `(~ ብር ${convertUSD(total, "ETB").toLocaleString()} ETB)`
                      : `(~ $${total.toLocaleString()} USD)`}
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex gap-2 text-xs text-slate-500">
                    <Check className="h-4 w-4 shrink-0 text-teal-600" />
                    Secure booking & verified local guides
                  </div>

                  <div className="flex gap-2 text-xs text-slate-500">
                    <Check className="h-4 w-4 shrink-0 text-teal-600" />
                    Local Ethiopian travel partner
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/tours/$tourId/book")({
  component: BookingPage,
});
