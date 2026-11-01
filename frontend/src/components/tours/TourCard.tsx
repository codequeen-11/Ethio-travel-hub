import { Clock, MapPin, Star } from "lucide-react";

// import type { Tour } from "#/data/tours";
import type { Tour } from "#/lib/tours";
import { Link } from "@tanstack/react-router";

interface TourCardProps {
  tour: Tour;
}

export function TourCard({ tour }: TourCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          // src={tour.image}
          src={
  tour.imageUrl ??
  "https://images.unsplash.com/photo-1548013146-72479768bada"
}
          alt={tour.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Category */}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm">
          {tour.category}
        </span>

        {tour.featured && (
          <span className="absolute right-4 top-4 rounded-full bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="h-4 w-4 text-teal-600" />
          <span>{tour.destination}</span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-lg font-bold text-slate-900">
          {tour.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
          {tour.description}
        </p>

        {/* Rating + Duration */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-current text-amber-400" />

            <span className="text-sm font-semibold text-slate-900">
              {tour.rating}
            </span>

            <span className="text-xs text-slate-400">
              ({tour.reviews})
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-sm text-slate-500">
            <Clock className="h-4 w-4" />
            {/* {tour.duration}{" "}
             */}
             {tour.durationDays}
            {tour.durationDays === 1 ? "day" : "days"}
          </div>
        </div>

        {/* Price */}
        <div className="mt-5 flex items-end justify-between">
          <div>
            <span className="text-xs text-slate-500">
              From
            </span>

            <p className="text-xl font-bold text-slate-900">
              ${tour.price}
              <span className="ml-1 text-xs font-normal text-slate-500">
                / person
              </span>
            </p>
          </div>

          {/* <button
            type="button"
            className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            View tour
          </button> */}
          <Link
  to="/tours/$tourId"
  params={{ tourId: tour.id }}
  className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
>
  View tour
</Link>
        </div>
      </div>
    </article>
  );
}