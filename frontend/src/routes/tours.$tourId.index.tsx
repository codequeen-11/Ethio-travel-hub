 import {
  ArrowLeft,
  Check,
  Clock,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import {
  createFileRoute,
  Link,
  notFound,
} from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";

import { tours } from "#/data/tours";
import { TourBookingCard } from "#/components/tours/TourBookingCard";
import { TourItinerary } from "#/components/tours/TourItinerary";

function TourDetailsPage() {
  const { tourId } = Route.useParams();

  const tour = tours.find(
    (item) => item.id === tourId,
  );

  if (!tour) {
    throw notFound();
  }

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
                  src={tour.image}
                  alt={tour.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
                  {tour.category}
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
                    <strong className="text-slate-900">
                      {tour.rating}
                    </strong>
                    ({tour.reviews} reviews)
                  </span>
                </div>

                <p className="mt-6 leading-7 text-slate-600">
                  {tour.longDescription}
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <Clock className="h-5 w-5 text-teal-700" />

                    <p className="mt-2 text-xs text-slate-500">
                      Duration
                    </p>

                    <p className="text-sm font-semibold text-slate-900">
                      {tour.duration} days
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <Users className="h-5 w-5 text-teal-700" />

                    <p className="mt-2 text-xs text-slate-500">
                      Group size
                    </p>

                    <p className="text-sm font-semibold text-slate-900">
                      {tour.groupSize}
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
                  {tour.longDescription}
                </p>

                <div className="mt-6">
                  <p className="text-sm font-semibold text-slate-900">
                    Difficulty
                  </p>

                  <p className="mt-1 text-sm text-slate-600">
                    {tour.difficulty}
                  </p>
                </div>
              </section>

              {/* Itinerary */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <TourItinerary itinerary={tour.itinerary} />
              </section>

              {/* Included / excluded */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      What's included
                    </h2>

                    <ul className="mt-5 space-y-3">
                      {tour.included.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm text-slate-600"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Not included
                    </h2>

                    <ul className="mt-5 space-y-3">
                      {tour.excluded.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm text-slate-600"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Provider */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  Your local experience provider
                </h2>

                <div className="mt-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-lg font-bold text-teal-700">
                    ET
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      EthioTravel Partner
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Local tourism provider · Ethiopia
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Booking */}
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