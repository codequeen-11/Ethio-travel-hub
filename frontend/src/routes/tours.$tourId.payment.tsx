import { useEffect, useState } from "react";
import {
  Building,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  CreditCard,
  Info,
  Loader2,
  Lock,
  QrCode,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Users,
  Wallet,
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
import {
  convertUSD,
  formatAmount,
  formatPrice,
  useCurrency,
  USD_TO_ETB_RATE,
} from "#/lib/currency";

export const Route = createFileRoute("/tours/$tourId/payment")({
  component: PaymentPage,
});

function PaymentPage() {
  const navigate = useNavigate();
  const { tourId } = Route.useParams();
  const { date, travelers } = Route.useSearch() as {
    date?: string;
    travelers: number;
  };

  const [currency] = useCurrency();

  const [tour, setTour] = useState<Tour | null>(() => {
    const found = staticTours.find((item) => item.id === tourId);
    return found ? (found as unknown as Tour) : null;
  });

  const [paymentMethod, setPaymentMethod] = useState<
    "telebirr" | "cbe-birr" | "chapa" | "card" | "arrival"
  >("telebirr");

  // Specific Payment Inputs
  const [telebirrPhone, setTelebirrPhone] = useState("0912345678");
  const [cbeReference, setCbeReference] = useState("");
  const [cardNumber, setCardNumber] = useState("4111 2222 3333 4444");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvv, setCardCvv] = useState("789");
  const [cardName, setCardName] = useState("");

  const [paymentStep, setPaymentStep] = useState<"SELECT" | "PROCESSING" | "SUCCESS">("SELECT");
  const [loadingTour, setLoadingTour] = useState(!tour);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentUser = getStoredUser();
  const token = getStoredToken();

  useEffect(() => {
    if (currentUser?.fullName) {
      setCardName(currentUser.fullName);
    }
  }, [currentUser]);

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

  const priceUSD = Number(tour?.price ?? 0);
  const totalUSD = priceUSD * (travelers || 1);
  const totalETB = convertUSD(totalUSD, "ETB");
  const image =
    tour?.imageUrl ?? tour?.image ?? "https://images.unsplash.com/photo-1548013146-72479768bada";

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

      // Instant digital payments clear immediately
      const isInstantPaid = ["telebirr", "cbe-birr", "chapa", "card"].includes(paymentMethod);

      // Ensure travel date is ISO formatted
      const travelDateIso = new Date(date || new Date().toISOString()).toISOString();

      const response = await createBooking({
        tourId: tour.id,
        travelDate: travelDateIso,
        travelers: Number(travelers || 1),
        paymentStatus: isInstantPaid ? "PAID" : "PENDING",
      });

      navigate({
        to: "/tours/$tourId/confirmation",
        params: { tourId },
        search: {
          date: date || new Date().toISOString().split("T")[0],
          travelers: travelers || 1,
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
            <p className="mt-4 text-sm text-slate-500">Preparing Ethiopian payment checkout...</p>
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
      <main className="min-h-screen bg-slate-50 pt-24 pb-16">
        <Container>
          <Link
            to="/tours/$tourId/book"
            params={{ tourId }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to booking details
          </Link>

          <div className="py-8">
            <div className="mb-8">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Secure Checkout
                </span>
                <span className="text-xs text-slate-400">Step 2 of 2</span>
              </div>

              <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Review and Payment
              </h1>

              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Confirm your travel dates and pay via Ethiopian mobile wallets, bank transfer, or international cards.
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
                      Sign in with Traveler Account
                    </Link>
                  </div>
                )}
              </div>
            )}

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
              {/* Left Column: Trip Details & Interactive Payment Methods */}
              <div className="space-y-6">
                {/* Trip summary card */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="text-lg font-bold text-slate-900">Trip Overview</h2>

                  <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img
                      src={image}
                      alt={tour.title}
                      className="h-32 w-full rounded-xl object-cover sm:h-24 sm:w-36"
                    />

                    <div className="space-y-1">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 uppercase tracking-wide">
                        {tour.category}
                      </span>
                      <h3 className="text-base font-bold text-slate-900">{tour.title}</h3>
                      <p className="text-xs text-slate-500">{tour.destination}</p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1 font-medium">
                          <CalendarDays className="h-3.5 w-3.5 text-teal-700" />
                          {date || "Travel date confirmed"}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Users className="h-3.5 w-3.5 text-teal-700" />
                          {travelers} {travelers === 1 ? "Traveler" : "Travelers"}
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Traveler Account status */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="text-lg font-bold text-slate-900">Traveler Contact</h2>

                  {currentUser ? (
                    <div className="mt-3 flex items-center justify-between rounded-xl bg-teal-50/70 border border-teal-200/70 p-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-white font-bold text-sm">
                          <UserCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{currentUser.fullName}</p>
                          <p className="text-xs text-slate-500">{currentUser.email}</p>
                        </div>
                      </div>

                      <span className="rounded-md bg-teal-100/80 px-2.5 py-1 text-xs font-semibold text-teal-800">
                        Signed In
                      </span>
                    </div>
                  ) : (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                      <p className="text-xs font-semibold text-amber-900">
                        Please sign in as a traveler to complete reservation.
                      </p>
                      <div className="mt-2 flex gap-2">
                        <Link
                          to="/login"
                          search={{
                            returnTo: `/tours/${tourId}/payment?date=${date}&travelers=${travelers}`,
                          }}
                          className="rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
                        >
                          Sign In
                        </Link>
                        <Link
                          to="/register"
                          className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Register
                        </Link>
                      </div>
                    </div>
                  )}
                </section>

                {/* Payment Methods Selection & Interactive Drawers */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">Select Payment Method</h2>
                      <p className="text-xs text-slate-500">
                        Choose Ethiopian mobile payment or international bank card.
                      </p>
                    </div>

                    <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 text-[11px] font-semibold text-slate-600">
                      <span>Rate: 1 USD = {USD_TO_ETB_RATE} ETB</span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {/* 1. Telebirr */}
                    <div
                      onClick={() => setPaymentMethod("telebirr")}
                      className={`cursor-pointer rounded-2xl border p-4 transition ${
                        paymentMethod === "telebirr"
                          ? "border-teal-600 bg-teal-50/30 ring-2 ring-teal-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="payment"
                            value="telebirr"
                            checked={paymentMethod === "telebirr"}
                            onChange={() => setPaymentMethod("telebirr")}
                            className="h-4 w-4 accent-teal-700"
                          />
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white font-bold text-sm">
                            📱
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-slate-900">
                                Telebirr (ቴሌብር)
                              </span>
                              <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-800">
                                Most Popular in Ethiopia
                              </span>
                            </div>
                            <p className="text-xs text-slate-500">
                              Instant mobile payment via Ethio Telecom Telebirr SuperApp
                            </p>
                          </div>
                        </div>

                        <span className="text-xs font-bold text-teal-800">
                          ብር {totalETB.toLocaleString()} ETB
                        </span>
                      </div>

                      {/* Expanded Telebirr Interactive Drawer */}
                      {paymentMethod === "telebirr" && (
                        <div className="mt-4 border-t border-slate-200/80 pt-4 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 space-y-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800">
                                Merchant Shortcode
                              </span>
                              <p className="text-base font-mono font-bold text-sky-950">984210</p>
                              <p className="text-[11px] text-slate-500">EthioTravel Hub Operations</p>
                            </div>

                            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 space-y-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800">
                                Total to Transfer
                              </span>
                              <p className="text-base font-bold text-slate-900">
                                ብር {totalETB.toLocaleString()}{" "}
                                <span className="text-xs font-normal text-slate-500">
                                  (${totalUSD} USD)
                                </span>
                              </p>
                              <p className="text-[11px] text-emerald-700 font-medium">
                                Zero transaction fee
                              </p>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-700">
                              Enter your Telebirr Mobile Phone Number
                            </label>
                            <div className="mt-1 flex items-center gap-2">
                              <div className="flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200">
                                <span>🇪🇹 +251</span>
                              </div>
                              <input
                                type="tel"
                                placeholder="09... or 07..."
                                value={telebirrPhone}
                                onChange={(e) => setTelebirrPhone(e.target.value)}
                                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-mono outline-none transition focus:border-teal-600 focus:ring-1 focus:ring-teal-100"
                              />
                            </div>
                            <p className="mt-1 text-[11px] text-slate-400">
                              A payment notification prompt will be sent to your phone.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 2. CBE Birr / Commercial Bank of Ethiopia */}
                    <div
                      onClick={() => setPaymentMethod("cbe-birr")}
                      className={`cursor-pointer rounded-2xl border p-4 transition ${
                        paymentMethod === "cbe-birr"
                          ? "border-teal-600 bg-teal-50/30 ring-2 ring-teal-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="payment"
                            value="cbe-birr"
                            checked={paymentMethod === "cbe-birr"}
                            onChange={() => setPaymentMethod("cbe-birr")}
                            className="h-4 w-4 accent-teal-700"
                          />
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-900 text-white font-bold text-sm">
                            <Building className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-slate-900">
                                CBE Birr & Bank Transfer (የኢትዮጵያ ንግድ ባንክ)
                              </span>
                            </div>
                            <p className="text-xs text-slate-500">
                              Commercial Bank of Ethiopia app, *847#, or direct branch deposit
                            </p>
                          </div>
                        </div>

                        <span className="text-xs font-bold text-teal-800">
                          ብር {totalETB.toLocaleString()} ETB
                        </span>
                      </div>

                      {/* Expanded CBE Drawer */}
                      {paymentMethod === "cbe-birr" && (
                        <div className="mt-4 border-t border-slate-200/80 pt-4 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-3 space-y-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-900">
                                CBE Account Number
                              </span>
                              <p className="text-sm font-mono font-bold text-purple-950">
                                1000 2489 3105
                              </p>
                              <p className="text-[11px] text-slate-500">EthioTravel Hub Operations</p>
                            </div>

                            <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-3 space-y-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-900">
                                CBE Birr Shortcode
                              </span>
                              <p className="text-sm font-mono font-bold text-purple-950">884422</p>
                              <p className="text-[11px] text-slate-500">USSD: *847# or CBE Birr App</p>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-700">
                              CBE Transaction Reference / FT Number
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. FT24335XXXXX from CBE SMS notification"
                              value={cbeReference}
                              onChange={(e) => setCbeReference(e.target.value)}
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-mono outline-none transition focus:border-teal-600 focus:ring-1 focus:ring-teal-100"
                            />
                            <p className="mt-1 text-[11px] text-slate-400">
                              Transfer the exact amount and paste the FT confirmation code here.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 3. Chapa Payment Gateway */}
                    <div
                      onClick={() => setPaymentMethod("chapa")}
                      className={`cursor-pointer rounded-2xl border p-4 transition ${
                        paymentMethod === "chapa"
                          ? "border-teal-600 bg-teal-50/30 ring-2 ring-teal-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="payment"
                            value="chapa"
                            checked={paymentMethod === "chapa"}
                            onChange={() => setPaymentMethod("chapa")}
                            className="h-4 w-4 accent-teal-700"
                          />
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold text-sm">
                            <Wallet className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-slate-900">
                                Chapa Gateway (ቻፓ)
                              </span>
                              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                                All Ethiopian Banks
                              </span>
                            </div>
                            <p className="text-xs text-slate-500">
                              Pay via Awash Birr, Dashen Bank, Telebirr, or local debit cards
                            </p>
                          </div>
                        </div>

                        <span className="text-xs font-bold text-teal-800">
                          ብር {totalETB.toLocaleString()} ETB
                        </span>
                      </div>
                    </div>

                    {/* 4. International Credit / Debit Card */}
                    <div
                      onClick={() => setPaymentMethod("card")}
                      className={`cursor-pointer rounded-2xl border p-4 transition ${
                        paymentMethod === "card"
                          ? "border-teal-600 bg-teal-50/30 ring-2 ring-teal-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="payment"
                            value="card"
                            checked={paymentMethod === "card"}
                            onChange={() => setPaymentMethod("card")}
                            className="h-4 w-4 accent-teal-700"
                          />
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white font-bold text-sm">
                            <CreditCard className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-slate-900">
                                International Credit / Debit Card
                              </span>
                            </div>
                            <p className="text-xs text-slate-500">
                              Visa, MasterCard, or American Express in USD ($)
                            </p>
                          </div>
                        </div>

                        <span className="text-xs font-bold text-slate-900">${totalUSD} USD</span>
                      </div>

                      {/* Card inputs */}
                      {paymentMethod === "card" && (
                        <div className="mt-4 border-t border-slate-200/80 pt-4 space-y-3">
                          <div>
                            <label className="block text-xs font-medium text-slate-700">
                              Cardholder Name
                            </label>
                            <input
                              type="text"
                              value={cardName}
                              onChange={(e) => setCardName(e.target.value)}
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs outline-none focus:border-teal-600"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-700">
                              Card Number
                            </label>
                            <input
                              type="text"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-mono outline-none focus:border-teal-600"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-slate-700">
                                Expiration (MM/YY)
                              </label>
                              <input
                                type="text"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-mono outline-none focus:border-teal-600"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-slate-700">
                                Security CVV
                              </label>
                              <input
                                type="text"
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value)}
                                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-mono outline-none focus:border-teal-600"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 5. Pay on Arrival */}
                    <div
                      onClick={() => setPaymentMethod("arrival")}
                      className={`cursor-pointer rounded-2xl border p-4 transition ${
                        paymentMethod === "arrival"
                          ? "border-teal-600 bg-teal-50/30 ring-2 ring-teal-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="payment"
                            value="arrival"
                            checked={paymentMethod === "arrival"}
                            onChange={() => setPaymentMethod("arrival")}
                            className="h-4 w-4 accent-teal-700"
                          />
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white font-bold text-sm">
                            <CheckCircle2 className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-slate-900">
                              Pay on Arrival (Cash / Transfer)
                            </span>
                            <p className="text-xs text-slate-500">
                              Confirm your booking now. Pay local agency upon arrival in Addis Ababa.
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          Pay Later
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column: Price Summary Sidebar with Dual Currencies */}
              <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-base font-bold text-slate-900">Payment Summary</h3>
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                    Transparent Pricing
                  </span>
                </div>

                <div className="mt-5 space-y-3.5 text-xs sm:text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">
                      Rate per traveler
                    </span>
                    <span className="font-medium text-slate-900">
                      ${priceUSD} / ብር {convertUSD(priceUSD, "ETB").toLocaleString()} ETB
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Number of travelers</span>
                    <span className="font-medium text-slate-900">
                      {travelers} {travelers === 1 ? "Traveler" : "Travelers"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Service & booking fee</span>
                    <span className="font-medium text-teal-700">0.00 (Free)</span>
                  </div>

                  <div className="my-4 border-t border-slate-100" />

                  {/* Dual Currency Totals */}
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between text-base">
                      <span className="font-bold text-slate-900">Total in ETB (ብር)</span>
                      <span className="text-2xl font-bold text-teal-800">
                        ብር {totalETB.toLocaleString()}{" "}
                        <span className="text-xs font-normal text-slate-500">ETB</span>
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between text-xs text-slate-500">
                      <span>Equivalent in USD ($)</span>
                      <span className="font-medium text-slate-700">
                        ${totalUSD.toLocaleString()} USD
                      </span>
                    </div>
                  </div>
                </div>

                {/* Confirm Button with dynamic action label */}
                <Button
                  onClick={handleConfirmAndPay}
                  disabled={submitting}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Securing Booking...
                    </>
                  ) : paymentMethod === "telebirr" ? (
                    <>
                      <Smartphone className="h-4 w-4" />
                      Pay with Telebirr (ብር {totalETB.toLocaleString()})
                    </>
                  ) : paymentMethod === "cbe-birr" ? (
                    <>
                      <Building className="h-4 w-4" />
                      Confirm CBE Transfer (ብር {totalETB.toLocaleString()})
                    </>
                  ) : paymentMethod === "chapa" ? (
                    <>
                      <Wallet className="h-4 w-4" />
                      Pay via Chapa (ብር {totalETB.toLocaleString()})
                    </>
                  ) : paymentMethod === "card" ? (
                    <>
                      <CreditCard className="h-4 w-4" />
                      Pay ${totalUSD} USD
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Reserve Now (Pay on Arrival)
                    </>
                  )}
                </Button>

                <p className="mt-3 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1">
                  <Lock className="h-3 w-3" />
                  Encrypted 256-bit SSL Ethiopian Payment Gateway
                </p>
              </aside>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}
