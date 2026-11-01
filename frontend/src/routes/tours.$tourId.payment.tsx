import { useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  CreditCard,
  Loader2,
  Lock,
  Smartphone,
  UserCheck,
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
import { getStoredToken, getStoredUser } from "#/lib/auth";
import { createBooking } from "#/lib/bookings";

function PaymentPage() {
  const navigate = useNavigate();
  const { tourId } = Route.useParams();
  const { date, travelers } = Route.useSearch();

  const [tour, setTour] = useState<Tour | null>(() => {
    const found = staticTours.find((item) => item.id === tourId);
    return found ? (found as unknown as Tour) : null;
  });

  const [paymentMethod, setPaymentMethod] = useState("telebirr");
  const [loadingTour, setLoadingTour] = useState(!tour);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentUser = getStoredUser();
  const token = getStoredToken();

  useEffect(() => {
    let isMounted = true;
    async function loadTour() {
      try {
        const data = await getTour(tourId);
        if (isMounted) setTour(data);
      } catch {
        // Fall back to static tour
      } finally {
        if (isMounted) setLoadingTour(false);
      }
    }
    loadTour();
    return () => {
      isMounted = false;
    };
  }, [tourId]);

  const price = Number(tour?.price ?? 0);
  const total = price * travelers;
  const image = tour?.imageUrl ?? tour?.image ?? "https://images.unsplash.com/photo-1548013146-72479768bada";

  const handleConfirmAndPay = async () => {
    if (!token || !currentUser) {
      setError("Please sign in with a traveler account before completing your booking.");
      return;
    }

    if (!tour) {
      setError("Tour information is missing.");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      // Ensure travel date is ISO formatted
      const travelDateIso = new Date(date || new Date().toISOString()).toISOString();

      const response = await createBooking({
        tourId: tour.id,
        travelDate: travelDateIso,
        travelers: Number(travelers),
      });

      navigate({
        to: "/tours/$tourId/confirmation",
        params: { tourId },
        search: {
          date,
          travelers,
          bookingNumber: response.booking.bookingNumber,
        },
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to confirm booking. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingTour && !tour) {
    return (
      <MarketingLayout>
        <main className="min-h-screen bg-slate-50 pt-24 text-center">
          <div className="py-20">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-700" />
            <p className="mt-4 text-sm text-slate-500">Preparing payment review...</p>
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
                Could not find the tour details for payment.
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

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-24">
        <Container>
          <Link
            to="/tours/$tourId/book"
            params={{ tourId }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to booking
          </Link>

          <div className="py-8">
            <div className="mb-8">
              <p className="text-sm font-semibold text-teal-700">Almost there</p>

              <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Review and payment
              </h1>

              <p className="mt-3 text-slate-600">
                Review your trip details and select your payment method.
              </p>
            </div>

            {error && (
              <div className="mb-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
                <p className="font-semibold">{error}</p>
                {!token && (
                  <div className="mt-3">
                    <Link
                      to="/login"
                      search={{
                        returnTo: `/tours/${tourId}/payment?date=${date}&travelers=${travelers}`,
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                    >
                      Sign in now
                    </Link>
                  </div>
                )}
              </div>
            )}

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
              {/* Main */}
              <div className="space-y-6">
                {/* Trip details */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="text-xl font-bold text-slate-900">Your trip</h2>

                  <div className="mt-6 flex flex-col gap-5 sm:flex-row">
                    <img
                      src={image}
                      alt={tour.title}
                      className="h-48 w-full rounded-xl object-cover sm:h-32 sm:w-48"
                    />

                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {tour.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {tour.destination}
                      </p>

                      <div className="mt-4 space-y-2 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-4 w-4 text-teal-700" />
                          <span>{date || "Travel date not selected"}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-teal-700" />
                          <span>
                            {travelers} {travelers === 1 ? "traveler" : "travelers"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Traveler identity check */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="text-xl font-bold text-slate-900">
                    Traveler Account
                  </h2>

                  {currentUser ? (
                    <div className="mt-4 flex items-center gap-3 rounded-xl bg-teal-50/60 border border-teal-100 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white font-bold text-sm">
                        <UserCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {currentUser.fullName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {currentUser.email} · {currentUser.role}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                      <p className="text-sm font-medium text-amber-900">
                        You need to be signed in as a traveler to complete this booking.
                      </p>
                      <p className="mt-1 text-xs text-amber-700">
                        Sign in with demo traveler account or create a free account.
                      </p>
                      <div className="mt-3 flex gap-2">
                        <Link
                          to="/login"
                          search={{
                            returnTo: `/tours/${tourId}/payment?date=${date}&travelers=${travelers}`,
                          }}
                          className="rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                        >
                          Sign in
                        </Link>
                        <Link
                          to="/register"
                          className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Register
                        </Link>
                      </div>
                    </div>
                  )}
                </section>

                {/* Payment method */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="text-xl font-bold text-slate-900">
                    Payment method
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Select how you would like to pay for your Ethiopian experience.
                  </p>

                  <div className="mt-6 space-y-3">
                    {[
                      {
                        id: "telebirr",
                        name: "Telebirr",
                        desc: "Pay instantly via Telebirr mobile wallet (Ethiopia)",
                        icon: Smartphone,
                      },
                      {
                        id: "cbe-birr",
                        name: "CBE Birr",
                        desc: "Commercial Bank of Ethiopia mobile payment",
                        icon: Smartphone,
                      },
                      {
                        id: "credit-card",
                        name: "Credit / Debit Card",
                        desc: "Visa, Mastercard, or international cards",
                        icon: CreditCard,
                      },
                      {
                        id: "cash",
                        name: "Pay on Arrival",
                        desc: "Confirm booking now and pay local agency in cash/transfer",
                        icon: CheckCircle2,
                      },
                    ].map((method) => {
                      const Icon = method.icon;
                      const selected = paymentMethod === method.id;

                      return (
                        <label
                          key={method.id}
                          className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition ${
                            selected
                              ? "border-teal-600 bg-teal-50/50"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={method.id}
                            checked={selected}
                            onChange={() => setPaymentMethod(method.id)}
                            className="mt-1 h-4 w-4 accent-teal-700"
                          />

                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4 text-teal-700" />
                              <span className="text-sm font-semibold text-slate-900">
                                {method.name}
                              </span>
                            </div>

                            <p className="mt-1 text-xs text-slate-500">
                              {method.desc}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Price summary sidebar */}
              <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
                <h3 className="text-lg font-bold text-slate-900">
                  Price summary
                </h3>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">
                      ${price} × {travelers} {travelers === 1 ? "traveler" : "travelers"}
                    </span>
                    <span className="font-medium text-slate-900">${total}</span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Service & booking fee</span>
                    <span className="font-medium text-teal-700">Free</span>
                  </div>

                  <div className="my-6 border-t border-slate-100" />

                  <div className="flex items-center justify-between text-base">
                    <span className="font-bold text-slate-900">Total (USD)</span>
                    <span className="text-2xl font-bold text-slate-900">
                      ${total}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleConfirmAndPay}
                  disabled={submitting}
                  className="mt-6 w-full flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating booking...
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" />
                      Confirm & Pay (${total})
                    </>
                  )}
                </Button>

                <p className="mt-3 text-center text-xs leading-5 text-slate-500">
                  By continuing, you agree to our booking terms and partner cancellation policies.
                </p>
              </aside>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/tours/$tourId/payment")({
  validateSearch: (search) => ({
    date: String(search.date ?? ""),
    travelers: Number(search.travelers ?? 1),
  }),
  component: PaymentPage,
});
