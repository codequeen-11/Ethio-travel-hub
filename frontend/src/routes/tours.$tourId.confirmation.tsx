import { useEffect, useState } from "react";
import {
  CheckCircle2,
  CalendarDays,
  Home,
  MapPin,
  Users,
  Copy,
  Check,
} from "lucide-react";
import {
  createFileRoute,
  Link,
} from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { tours as staticTours } from "#/data/tours";
import { getTour, type Tour } from "#/lib/tours";

interface ConfirmationSearch {
  date?: string;
  travelers?: number;
  bookingNumber?: string;
}

function ConfirmationPage() {
  const { tourId } = Route.useParams();
  const search = Route.useSearch();
  const [copied, setCopied] = useState(false);

  const [tour, setTour] = useState<Tour | null>(() => {
    const found = staticTours.find((item) => item.id === tourId);
    return found ? (found as unknown as Tour) : null;
  });

  useEffect(() => {
    let isMounted = true;
    async function loadTour() {
      try {
        const data = await getTour(tourId);
        if (isMounted) setTour(data);
      } catch {
        // Fall back to static
      }
    }
    loadTour();
    return () => {
      isMounted = false;
    };
  }, [tourId]);

  const date = search.date || "Scheduled with partner";
  const travelers = Number(search.travelers ?? 1);
  const bookingNumber =
    search.bookingNumber ||
    `ETH-${new Date().getFullYear()}-${(tourId || "TOUR").slice(0, 4).toUpperCase()}01`;

  const price = Number(tour?.price ?? 0);
  const total = price * travelers;
  const image = tour?.imageUrl ?? tour?.image ?? "https://images.unsplash.com/photo-1548013146-72479768bada";

  const copyBookingNumber = () => {
    navigator.clipboard?.writeText(bookingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-24">
        <Container>
          <div className="mx-auto max-w-3xl py-12 sm:py-16">
            {/* Success Heading */}
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-50">
                <CheckCircle2 className="h-11 w-11 text-teal-600" />
              </div>

              <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-teal-700">
                Booking Confirmed
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                You're ready to explore Ethiopia!
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-slate-600">
                Your booking request has been successfully recorded in the system. The local travel partner has received your booking details.
              </p>
            </div>

            {/* Booking Reference Card */}
            <section className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative">
                <img
                  src={image}
                  alt={tour?.title ?? "Ethiopian Tour"}
                  className="h-56 w-full object-cover sm:h-72"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="rounded-full bg-teal-600/90 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                    {tour?.category ?? "Experience"}
                  </span>

                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                    {tour?.title ?? "Ethiopian Tour"}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {/* Official Booking Number from PostgreSQL */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Booking Reference Number
                    </span>

                    <p className="text-xl font-mono font-bold text-slate-900 mt-0.5">
                      {bookingNumber}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={copyBookingNumber}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-teal-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Reference
                      </>
                    )}
                  </button>
                </div>

                {/* Details Grid */}
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50">
                      <CalendarDays className="h-5 w-5 text-teal-700" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Travel date</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {date}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50">
                      <Users className="h-5 w-5 text-teal-700" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Travelers</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {travelers} {travelers === 1 ? "traveler" : "travelers"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50">
                      <MapPin className="h-5 w-5 text-teal-700" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Destination</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {tour?.destination ?? "Ethiopia"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="my-7 border-t border-slate-100" />

                {/* Total amount */}
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-600">
                    Total Booking Amount
                  </span>

                  <span className="text-2xl font-bold text-slate-900">
                    ${total}
                  </span>
                </div>

                {/* Partner note */}
                <div className="mt-6 rounded-xl bg-teal-50/50 border border-teal-100 p-4">
                  <p className="text-xs font-semibold text-teal-900 uppercase tracking-wide">
                    Local Partner Confirmation
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-5">
                    Your assigned provider ({tour?.agency?.name ?? "EthioTravel Verified Partner"}) has received this booking request. You will receive an email confirmation with local meetup and guide coordinates prior to your travel date.
                  </p>
                </div>
              </div>
            </section>

            {/* CTAs */}
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto flex items-center justify-center gap-2">
                  <Home className="h-4 w-4" />
                  Return home
                </Button>
              </Link>

              <Link to="/tours" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto">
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

export const Route = createFileRoute("/tours/$tourId/confirmation")({
  validateSearch: (search: Record<string, unknown>): ConfirmationSearch => ({
    date: search.date ? String(search.date) : undefined,
    travelers: search.travelers ? Number(search.travelers) : 1,
    bookingNumber: search.bookingNumber ? String(search.bookingNumber) : undefined,
  }),
  component: ConfirmationPage,
});
