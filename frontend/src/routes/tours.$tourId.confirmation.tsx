 import {
  CheckCircle2,
  CalendarDays,
  Home,
  MapPin,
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

function ConfirmationPage() {
  const { tourId } = Route.useParams();
  const { date, travelers } = Route.useSearch();

  const tour = tours.find((item) => item.id === tourId);

  if (!tour) {
    throw notFound();
  }

  // Temporary frontend booking reference.
  // Later this will come from our backend.
  const bookingId = `ETH-${new Date().getFullYear()}-${tour.id
    .slice(0, 4)
    .toUpperCase()}01`;

  const total = tour.price * travelers;

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-24">
        <Container>
          <div className="mx-auto max-w-3xl py-12 sm:py-16">
            {/* Success */}
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-50">
                <CheckCircle2 className="h-11 w-11 text-teal-600" />
              </div>

              <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-teal-700">
                Booking confirmed
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                You're ready to explore Ethiopia!
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-slate-600">
                Your booking request has been received. We've
                prepared the details of your trip below.
              </p>
            </div>

            {/* Booking card */}
            <section className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="h-56 w-full object-cover sm:h-72"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 text-white sm:p-8">
                  <p className="text-sm font-medium text-white/80">
                    Your adventure
                  </p>

                  <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                    {tour.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {/* Booking ID */}
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Booking reference
                  </p>

                  <p className="mt-1 text-lg font-bold tracking-wide text-slate-900">
                    {bookingId}
                  </p>
                </div>

                {/* Details */}
                <div className="mt-7 grid gap-5 sm:grid-cols-3">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50">
                      <CalendarDays className="h-5 w-5 text-teal-700" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Travel date
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {date || "Date pending"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50">
                      <Users className="h-5 w-5 text-teal-700" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Travelers
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {travelers}{" "}
                        {travelers === 1
                          ? "traveler"
                          : "travelers"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50">
                      <MapPin className="h-5 w-5 text-teal-700" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Destination
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {tour.destination}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="my-7 border-t border-slate-100" />

                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-600">
                    Total booking amount
                  </span>

                  <span className="text-2xl font-bold text-slate-900">
                    ${total}
                  </span>
                </div>
              </div>
            </section>

            {/* Next steps */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-bold text-slate-900">
                What happens next?
              </h2>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
                    1
                  </div>

                  <p className="text-sm leading-6 text-slate-600">
                    We'll send your booking details and
                    confirmation to your email.
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
                    2
                  </div>

                  <p className="text-sm leading-6 text-slate-600">
                    Your local travel partner will contact you
                    with the final trip arrangements.
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
                    3
                  </div>

                  <p className="text-sm leading-6 text-slate-600">
                    You can manage your booking from your
                    traveler dashboard once you sign in.
                  </p>
                </div>
              </div>
            </section>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                to="/"
                className="w-full sm:w-auto"
              >
                <Button className="w-full gap-2 sm:w-auto">
                  <Home className="h-4 w-4" />
                  Back to home
                </Button>
              </Link>

              <Link
                to="/tours"
                className="w-full sm:w-auto"
              >
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  Explore more tours
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute(
  "/tours/$tourId/confirmation",
)({
  validateSearch: (search) => ({
    date: String(search.date ?? ""),
    travelers: Number(search.travelers ?? 1),
  }),

  component: ConfirmationPage,
});