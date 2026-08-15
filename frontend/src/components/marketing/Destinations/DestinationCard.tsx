import { ArrowUpRight, MapPin } from "lucide-react";

import type { Destination } from "#/data/destinations";

interface DestinationCardProps {
  destination: Destination;
  featured?: boolean;
}

export function DestinationCard({
  destination,
  featured = false,
}: DestinationCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl ${
        featured
          ? "min-h-[520px] md:min-h-[620px]"
          : "min-h-[250px] md:min-h-[295px]"
      }`}
    >
      {/* Image */}
      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-sm text-white/80">
          <MapPin className="h-4 w-4" />
          {destination.region}
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <h3
              className={`font-bold tracking-tight ${
                featured
                  ? "text-3xl sm:text-4xl"
                  : "text-2xl"
              }`}
            >
              {destination.name}
            </h3>

            <p
              className={`mt-2 max-w-lg text-sm leading-6 text-white/75 ${
                featured ? "line-clamp-2" : "line-clamp-1"
              }`}
            >
              {destination.description}
            </p>

            <p className="mt-3 text-sm font-medium text-white/90">
              {destination.tours} experiences
            </p>
          </div>

          <button
            type="button"
            aria-label={`Explore ${destination.name}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45"
          >
            <ArrowUpRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}