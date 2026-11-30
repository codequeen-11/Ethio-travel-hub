import { CalendarDays, Check, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type { Tour } from "#/lib/tours";
import { formatPrice, useCurrency, convertUSD } from "#/lib/currency";

interface TourBookingCardProps {
  tour: Tour;
}

export function TourBookingCard({ tour }: TourBookingCardProps) {
  const [currency] = useCurrency();
  const durationDays = tour.durationDays ?? tour.duration ?? 1;
  const slugOrId = tour.slug || tour.id;
  const priceUSD = Number(tour.price ?? 0);
  const priceETB = convertUSD(priceUSD, "ETB");

  const includedItems: string[] = Array.isArray(tour.includedItems)
    ? tour.includedItems.map((i) => i.item)
    : Array.isArray((tour as any).included)
      ? (tour as any).included
      : [];

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg lg:sticky lg:top-28">
      <div>
        <span className="text-sm text-slate-500">From</span>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold text-slate-900">
            {formatPrice(priceUSD, currency)}
          </span>

          <span className="text-sm text-slate-500">/ person</span>
        </div>

        <p className="mt-1 text-xs text-slate-400">
          {currency === "USD" ? `(~ ብር ${priceETB.toLocaleString()} ETB)` : `(~ $${priceUSD.toLocaleString()} USD)`}
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <CalendarDays className="h-5 w-5 text-teal-700 shrink-0" />

          <div>
            <p className="text-xs text-slate-500">Duration</p>
            <p className="text-sm font-medium text-slate-900">
              {durationDays} {durationDays === 1 ? "day" : "days"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <Users className="h-5 w-5 text-teal-700 shrink-0" />

          <div>
            <p className="text-xs text-slate-500">Group size</p>
            <p className="text-sm font-medium text-slate-900">
              {tour.groupSize ?? "2-12 travelers"}
            </p>
          </div>
        </div>
      </div>

      <Link
        to="/tours/$tourId/book"
        params={{ tourId: slugOrId }}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-teal-800"
      >
        Book this tour
      </Link>

      <p className="mt-3 text-center text-xs text-slate-500">
        You won't be charged yet
      </p>

      {includedItems.length > 0 && (
        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="text-sm font-semibold text-slate-900">
            What's included
          </p>

          <ul className="mt-3 space-y-2">
            {includedItems.slice(0, 4).map((item, idx) => (
              <li
                key={idx}
                className="flex gap-2 text-sm text-slate-600"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
