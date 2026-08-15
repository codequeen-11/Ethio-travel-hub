import { ArrowRight } from "lucide-react";

import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

import { destinations } from "#/data/destinations";
import { DestinationCard } from "./DestinationCard";

export function FeaturedDestinations() {
  const [featured, ...remaining] = destinations;

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        {/* Section heading */}
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Explore Ethiopia
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Places that stay with you
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              From ancient wonders to dramatic landscapes, discover
              destinations that make Ethiopia unforgettable.
            </p>
          </div>

          <Button
            variant="outline"
            className="w-fit shrink-0"
          >
            View all destinations
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Desktop grid */}
        <div className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {/* Featured destination */}
          <div className="md:row-span-2">
            <DestinationCard
              destination={featured}
              featured
            />
          </div>

          {/* Remaining destinations */}
          {remaining.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>

        {/* Mobile horizontal experience */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:hidden">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="w-[82vw] shrink-0 snap-center"
            >
              <DestinationCard
                destination={destination}
                featured
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}