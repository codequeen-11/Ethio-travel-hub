import type { Tour } from "#/data/tours";

interface TourItineraryProps {
  itinerary: Tour["itinerary"];
}

export function TourItinerary({
  itinerary,
}: TourItineraryProps) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-900">
        Itinerary
      </h2>

      <div className="mt-7">
        {itinerary.map((item, index) => (
          <div
            key={item.day}
            className="relative flex gap-5 pb-8 last:pb-0"
          >
            {/* Timeline */}
            {index !== itinerary.length - 1 && (
              <div className="absolute left-5 top-11 h-[calc(100%-1.5rem)] w-px bg-slate-200" />
            )}

            <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-bold text-white">
              {item.day}
            </div>

            <div className="pt-1">
              <h3 className="font-semibold text-slate-900">
                Day {item.day}: {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}