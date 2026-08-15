
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  CreditCard,
  Smartphone,
  Users,
} from "lucide-react";

import {
  createFileRoute,
  Link,
  notFound,
} from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { tours } from "#/data/tours";

function PaymentPage() {
  const { tourId } = Route.useParams();

  const { date, travelers } = Route.useSearch();

  const tour = tours.find(
    (item) => item.id === tourId,
  );

  if (!tour) {
    throw notFound();
  }

  const total = tour.price * travelers;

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
              <p className="text-sm font-semibold text-teal-700">
                Almost there
              </p>

              <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Review and payment
              </h1>

              <p className="mt-3 text-slate-600">
                Review your trip details before completing
                your booking.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
              {/* Main */}
              <div className="space-y-6">
                {/* Trip details */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="text-xl font-bold text-slate-900">
                    Your trip
                  </h2>

                  <div className="mt-6 flex flex-col gap-5 sm:flex-row">
                    <img
                      src={tour.image}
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
                          <span>
                            {date || "Date not selected"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-teal-700" />
                          <span>
                            {travelers}{" "}
                            {travelers === 1
                              ? "traveler"
                              : "travelers"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Payment method */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="text-xl font-bold text-slate-900">
                    Payment method
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Choose how you'd like to pay.
                  </p>

                  <div className="mt-6 space-y-3">
                    <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-teal-600 bg-teal-50 p-4">
                      <input
                        type="radio"
                        name="payment"
                        value="telebirr"
                        defaultChecked
                        className="h-4 w-4 accent-teal-700"
                      />

                      <Smartphone className="h-5 w-5 text-teal-700" />

                      <div>
                        <p className="font-semibold text-slate-900">
                          Telebirr
                        </p>

                        <p className="text-xs text-slate-500">
                          Pay securely using Telebirr
                        </p>
                      </div>
                    </label>

                    <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-teal-400">
                      <input
                        type="radio"
                        name="payment"
                        value="chapa"
                        className="h-4 w-4 accent-teal-700"
                      />

                      <CreditCard className="h-5 w-5 text-slate-500" />

                      <div>
                        <p className="font-semibold text-slate-900">
                          Chapa
                        </p>

                        <p className="text-xs text-slate-500">
                          Pay using Chapa
                        </p>
                      </div>
                    </label>

                    <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-teal-400">
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        className="h-4 w-4 accent-teal-700"
                      />

                      <CreditCard className="h-5 w-5 text-slate-500" />

                      <div>
                        <p className="font-semibold text-slate-900">
                          Bank card
                        </p>

                        <p className="text-xs text-slate-500">
                          Visa or Mastercard
                        </p>
                      </div>
                    </label>
                  </div>
                </section>

                {/* Security */}
                <div className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600" />

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Secure checkout
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Your payment information will be securely
                      processed by our payment provider.
                    </p>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
                <h2 className="text-lg font-bold text-slate-900">
                  Price summary
                </h2>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">
                      ${tour.price} × {travelers} travelers
                    </span>

                    <span className="font-medium text-slate-900">
                      ${total}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">
                      Service fee
                    </span>

                    <span className="font-medium text-slate-900">
                      $0
                    </span>
                  </div>
                </div>

                <div className="my-6 border-t border-slate-100" />

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-slate-900">
                    ${total}
                  </span>
                </div>

                {/* <Button className="mt-6 w-full">
                  Confirm & Pay
                </Button> */}
                <Link
  to="/tours/$tourId/confirmation"
  params={{ tourId }}
  search={{
    date,
    travelers,
  }}
  className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-teal-800"
>
  Confirm & Pay
</Link>

                <p className="mt-3 text-center text-xs leading-5 text-slate-500">
                  By continuing, you agree to our booking
                  terms and cancellation policy.
                </p>
              </aside>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute(
  "/tours/$tourId/payment",
)({
  validateSearch: (search) => ({
    date: String(search.date ?? ""),
    travelers: Number(search.travelers ?? 1),
  }),

  component: PaymentPage,
});