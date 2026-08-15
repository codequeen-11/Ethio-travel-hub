import { CalendarDays, Check, Users } from "lucide-react";

import type { Tour } from "#/data/tours";
// import { Button } from "#/components/ui/Button";
import { Link } from "@tanstack/react-router";

interface TourBookingCardProps {
  tour: Tour;
}

export function TourBookingCard({
  tour,
}: TourBookingCardProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg lg:sticky lg:top-28">
      <div>
        <span className="text-sm text-slate-500">
          From
        </span>

        <div className="mt-1 flex items-end gap-1">
          <span className="text-3xl font-bold text-slate-900">
            ${tour.price}
          </span>

          <span className="mb-1 text-sm text-slate-500">
            / person
          </span>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <CalendarDays className="h-5 w-5 text-teal-700" />

          <div>
            <p className="text-xs text-slate-500">
              Duration
            </p>

            <p className="text-sm font-medium text-slate-900">
              {tour.duration} days
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <Users className="h-5 w-5 text-teal-700" />

          <div>
            <p className="text-xs text-slate-500">
              Group size
            </p>

            <p className="text-sm font-medium text-slate-900">
              {tour.groupSize}
            </p>
          </div>
        </div>
      </div>

      {/* <Button className="mt-6 w-full" size="lg">
        Book this tour
      </Button> */}

      <Link
     to="/tours/$tourId/book"
     params={{ tourId: tour.id }}
     className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-teal-800"
>
    Book this tour
  </Link>

      <p className="mt-3 text-center text-xs text-slate-500">
        You won't be charged yet
      </p>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="text-sm font-semibold text-slate-900">
          What's included
        </p>

        <ul className="mt-3 space-y-2">
          {tour.included.slice(0, 4).map((item) => (
            <li
              key={item}
              className="flex gap-2 text-sm text-slate-600"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}