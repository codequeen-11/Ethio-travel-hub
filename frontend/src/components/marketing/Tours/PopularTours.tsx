import { ArrowRight } from "lucide-react";

import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

import { tours, type TourCategory } from "#/data/tours";
import { TourCard } from "./TourCard";

const categories: Array<"All" | TourCategory> = [
  "All",
  "Culture",
  "Adventure",
  "Nature",
  "Wildlife",
];

export function PopularTours() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24 lg:py-28">
      <Container>
        {/* Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Popular experiences
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Find your next adventure
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Explore carefully selected experiences from local
              travel experts across Ethiopia.
            </p>
          </div>

          <Button
            variant="outline"
            className="w-fit shrink-0"
          >
            View all tours
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Categories */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                index === 0
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Tour grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tours.slice(0, 3).map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}