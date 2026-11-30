import { useEffect, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Loader2,
  MapPin,
  RefreshCw,
  User as UserIcon,
  Users,
  XCircle,
} from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { getStoredToken, getStoredUser, type User } from "#/lib/auth";
import {
  cancelBooking,
  getMyBookings,
  type Booking,
} from "#/lib/bookings";
import { formatPrice, useCurrency, convertUSD } from "#/lib/currency";

function MyBookingsPage() {
  const [currency] = useCurrency();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = getStoredUser();
    const storedToken = getStoredToken();
    setUser(storedUser);
    setToken(storedToken);

    if (storedToken) {
      loadBookings();
    } else {
      setLoading(false);
    }
  }, []);

  const loadBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMyBookings();
      setBookings(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your bookings. Please verify your connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId: string) => {
    const confirm = window.confirm(
      "Are you sure you want to cancel this booking request?",
    );
    if (!confirm) return;

    try {
      setCancellingId(bookingId);
      await cancelBooking(bookingId);
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId ? { ...b, status: "CANCELLED" as const } : b,
        ),
      );
    } catch (err) {
      alert(
        err instanceof Error
          ? err.message
          : "Failed to cancel booking. Please try again.",
      );
    } finally {
      setCancellingId(null);
    }
  };

  const copyBookingCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20">
        {/* Header Hero */}
        <section className="border-b border-slate-200 bg-white">
          <Container>
            <div className="py-12 sm:py-16">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
                    <Compass className="h-3.5 w-3.5" />
                    Traveler Dashboard
                  </div>

                  <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    My Bookings & Expeditions
                  </h1>

                  <p className="mt-2 text-sm text-slate-500 max-w-xl">
                    Review your Ethiopian journeys, confirm booking reference codes, and track reservation statuses with local travel partners.
                  </p>
                </div>

                {user && (
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 shrink-0">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white font-bold">
                      <UserIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {user.fullName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* Content Area */}
        <Container>
          <div className="py-10 sm:py-14">
            {/* Case 1: Not logged in */}
            {!token && (
              <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <UserIcon className="h-7 w-7" />
                </div>

                <h2 className="mt-4 text-xl font-bold text-slate-900">
                  Sign in to view your bookings
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Please sign in with your traveler account to access your upcoming Ethiopian itineraries and bookings.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Link to="/login" search={{ returnTo: "/my-bookings" }}>
                    <Button className="w-full">Sign in</Button>
                  </Link>

                  <Link to="/register">
                    <Button variant="outline" className="w-full">
                      Create an account
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* Case 2: Loading skeleton */}
            {token && loading && (
              <div className="space-y-5">
                {[1, 2, 3].map((key) => (
                  <div
                    key={key}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm animate-pulse"
                  >
                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="h-40 sm:h-32 sm:w-48 rounded-xl bg-slate-200 shrink-0" />
                      <div className="flex-1 space-y-3">
                        <div className="h-5 w-1/3 rounded bg-slate-200" />
                        <div className="h-4 w-1/2 rounded bg-slate-200" />
                        <div className="mt-4 h-8 w-1/4 rounded bg-slate-200" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Case 3: Error */}
            {token && !loading && error && (
              <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
                <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
                <h2 className="mt-3 text-lg font-bold text-slate-900">
                  Unable to load bookings
                </h2>
                <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={loadBookings}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                >
                  <RefreshCw className="h-4 w-4" />
                  Try again
                </button>
              </div>
            )}

            {/* Case 4: Empty Bookings */}
            {token && !loading && !error && bookings.length === 0 && (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm max-w-2xl mx-auto">
                <Compass className="mx-auto h-12 w-12 text-slate-400" />
                <h2 className="mt-4 text-xl font-bold text-slate-900">
                  No bookings yet
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  You haven't reserved any travel experiences yet. Explore curated tours across the Simien Mountains, Lalibela, Danakil, and more.
                </p>
                <Link to="/tours" className="mt-6 inline-block">
                  <Button size="lg">Explore Ethiopian Tours</Button>
                </Link>
              </div>
            )}

            {/* Case 5: Content List */}
            {token && !loading && !error && bookings.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">
                    Showing{" "}
                    <span className="font-semibold text-slate-900">
                      {bookings.length}
                    </span>{" "}
                    {bookings.length === 1 ? "booking" : "bookings"}
                  </p>

                  <button
                    type="button"
                    onClick={loadBookings}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                  </button>
                </div>

                <div className="grid gap-6">
                  {bookings.map((booking) => {
                    const tour = booking.tour;
                    const image =
                      tour?.imageUrl ||
                      "https://images.unsplash.com/photo-1548013146-72479768bada";
                    const isCancelled = booking.status === "CANCELLED";
                    const isConfirmed = booking.status === "CONFIRMED";
                    const isPending = booking.status === "PENDING";
                    const slugOrId = tour?.slug || tour?.id;

                    return (
                      <article
                        key={booking.id}
                        className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
                          isCancelled
                            ? "border-slate-200 opacity-70"
                            : "border-slate-200 hover:shadow-md"
                        }`}
                      >
                        <div className="grid gap-6 p-6 sm:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr_200px] items-center">
                          {/* Tour image */}
                          <div className="relative aspect-[16/10] sm:aspect-square overflow-hidden rounded-xl">
                            <img
                              src={image}
                              alt={tour?.title ?? "Tour"}
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-sm backdrop-blur-sm">
                              {tour?.destination ?? "Ethiopia"}
                            </span>
                          </div>

                          {/* Tour details */}
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                              {/* Booking Status Badge */}
                              {isConfirmed && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Confirmed
                                </span>
                              )}
                              {isPending && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                                  <Clock className="h-3.5 w-3.5" />
                                  Pending Confirmation
                                </span>
                              )}
                              {isCancelled && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                                  <XCircle className="h-3.5 w-3.5" />
                                  Cancelled
                                </span>
                              )}

                              {/* Payment badge */}
                              <span
                                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                  booking.paymentStatus === "PAID"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                Payment: {booking.paymentStatus}
                              </span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900">
                              {tour?.title ?? "Ethiopian Travel Experience"}
                            </h3>

                            {/* Reference code pill */}
                            <div className="inline-flex items-center gap-2 rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5">
                              <span className="text-xs text-slate-500 font-mono">
                                Ref: <strong>{booking.bookingNumber}</strong>
                              </span>

                              <button
                                type="button"
                                onClick={() => copyBookingCode(booking.bookingNumber)}
                                className="text-slate-400 hover:text-teal-700 transition"
                                title="Copy reference"
                              >
                                {copiedCode === booking.bookingNumber ? (
                                  <Check className="h-3.5 w-3.5 text-teal-600" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" />
                                )}
                              </button>
                            </div>

                            {/* Meta items */}
                            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-slate-600">
                              <div className="flex items-center gap-1.5">
                                <CalendarDays className="h-4 w-4 text-teal-700" />
                                <span>{formatDate(booking.travelDate)}</span>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <Users className="h-4 w-4 text-teal-700" />
                                <span>
                                  {booking.travelers}{" "}
                                  {booking.travelers === 1 ? "traveler" : "travelers"}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4 text-teal-700" />
                                <span>{tour?.destination}</span>
                              </div>
                            </div>
                          </div>

                          {/* Price & Actions */}
                          <div className="flex sm:flex-col items-end sm:items-end justify-between border-t sm:border-t-0 sm:border-l border-slate-100 pt-4 sm:pt-0 sm:pl-6 space-y-3">
                            <div>
                              <p className="text-xs text-slate-400 text-right">
                                Total Price
                              </p>
                              <p className="text-xl sm:text-2xl font-bold text-slate-900 text-right">
                                {formatPrice(Number(booking.totalAmount), currency)}
                              </p>
                              <p className="text-[11px] text-slate-400 text-right">
                                {currency === "USD"
                                  ? `(~ ብር ${convertUSD(Number(booking.totalAmount), "ETB").toLocaleString()} ETB)`
                                  : `(~ $${Number(booking.totalAmount).toLocaleString()} USD)`}
                              </p>
                            </div>

                            <div className="flex flex-col gap-2 w-full sm:w-auto">
                              {slugOrId && (
                                <Link
                                  to="/tours/$tourId"
                                  params={{ tourId: slugOrId }}
                                  className="w-full text-center rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition"
                                >
                                  View Tour
                                </Link>
                              )}

                              {isPending && (
                                <button
                                  type="button"
                                  onClick={() => handleCancel(booking.id)}
                                  disabled={cancellingId === booking.id}
                                  className="rounded-xl border border-red-200 hover:bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition disabled:opacity-50"
                                >
                                  {cancellingId === booking.id ? (
                                    <span className="flex items-center justify-center gap-1">
                                      <Loader2 className="h-3 w-3 animate-spin" />
                                      Cancelling...
                                    </span>
                                  ) : (
                                    "Cancel Booking"
                                  )}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/my-bookings")({
  component: MyBookingsPage,
});

