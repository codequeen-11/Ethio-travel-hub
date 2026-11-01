import { useEffect, useMemo, useState } from "react";
import { RefreshCw, SlidersHorizontal, Sparkles } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { getTours, type Tour } from "#/lib/tours";
import { TourCard } from "#/components/tours/TourCard";
import { TourSearch } from "#/components/tours/TourSearch";
import { TourFilters } from "#/components/tours/TourFilters";

function ToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [duration, setDuration] = useState("all");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("popular");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const loadTours = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getTours();
      setTours(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load tours. Please verify the backend is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTours();
  }, []);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setDuration("all");
    setPrice("all");
    setSort("popular");
  };

  const filteredTours = useMemo(() => {
    let result = tours.filter((tour) => {
      const query = search.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        tour.title.toLowerCase().includes(query) ||
        tour.destination.toLowerCase().includes(query) ||
        tour.description.toLowerCase().includes(query);

      const matchesCategory =
        category.toLowerCase() === "all" ||
        tour.category.toLowerCase().startsWith(category.toLowerCase().slice(0, 4));

      const durationDays = tour.durationDays ?? tour.duration ?? 1;
      const matchesDuration =
        duration === "all" ||
        (duration === "short" && durationDays <= 3) ||
        (duration === "medium" && durationDays >= 4 && durationDays <= 7) ||
        (duration === "long" && durationDays >= 8);

      const priceNum = Number(tour.price);
      const matchesPrice =
        price === "all" ||
        (price === "under100" && priceNum < 100) ||
        (price === "100-300" && priceNum >= 100 && priceNum <= 300) ||
        (price === "300+" && priceNum > 300);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDuration &&
        matchesPrice
      );
    });

    result = [...result].sort((a, b) => {
      const priceA = Number(a.price);
      const priceB = Number(b.price);
      const ratingA = Number(a.rating ?? 0);
      const ratingB = Number(b.rating ?? 0);

      if (sort === "price-low") {
        return priceA - priceB;
      }
      if (sort === "price-high") {
        return priceB - priceA;
      }
      if (sort === "rating") {
        return ratingB - ratingA;
      }

      // Default: featured tours first, then newest
      return Number(b.featured) - Number(a.featured);
    });

    return result;
  }, [tours, search, category, duration, price, sort]);

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20">
        {/* Header banner */}
        <section className="border-b border-slate-200 bg-white">
          <Container>
            <div className="py-12 sm:py-16">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
                  <Sparkles className="h-3.5 w-3.5" />
                  Explore Ethiopia
                </div>

                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Discover Unforgettable Journeys
                </h1>

                <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg">
                  Browse authentic travel experiences, mountain expeditions, historic circuits, and cultural tours across Ethiopia.
                </p>
              </div>

              {/* Search input */}
              <div className="mt-8 max-w-3xl">
                <TourSearch
                  value={search}
                  onChange={setSearch}
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Marketplace grid */}
        <Container>
          <div className="py-8 sm:py-10">
            {/* Mobile controls */}
            <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
              <button
                type="button"
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <SlidersHorizontal className="h-4 w-4" />
                {showMobileFilters ? "Hide filters" : "Filters"}
              </button>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-sm outline-none"
              >
                <option value="popular">Most popular</option>
                <option value="rating">Highest rated</option>
                <option value="price-low">Lowest price</option>
                <option value="price-high">Highest price</option>
              </select>
            </div>

            {/* Mobile filter panel */}
            {showMobileFilters && (
              <div className="mb-6 block lg:hidden">
                <TourFilters
                  category={category}
                  duration={duration}
                  price={price}
                  onCategoryChange={setCategory}
                  onDurationChange={setDuration}
                  onPriceChange={setPrice}
                />
              </div>
            )}

            <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
              {/* Desktop sidebar filters */}
              <div className="hidden lg:block">
                <TourFilters
                  category={category}
                  duration={duration}
                  price={price}
                  onCategoryChange={setCategory}
                  onDurationChange={setDuration}
                  onPriceChange={setPrice}
                />
              </div>

              {/* Results area */}
              <section>
                {/* Desktop toolbar */}
                <div className="mb-6 hidden items-center justify-between lg:flex">
                  <p className="text-sm text-slate-500">
                    Showing{" "}
                    <span className="font-semibold text-slate-900">
                      {filteredTours.length}
                    </span>{" "}
                    {filteredTours.length === 1 ? "experience" : "experiences"}
                  </p>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Sort by:</span>
                    <select
                      value={sort}
                      onChange={(event) => setSort(event.target.value)}
                      className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-teal-500"
                    >
                      <option value="popular">Most popular</option>
                      <option value="rating">Highest rated</option>
                      <option value="price-low">Lowest price</option>
                      <option value="price-high">Highest price</option>
                    </select>
                  </div>
                </div>

                {/* State: Loading */}
                {loading && (
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map((key) => (
                      <div
                        key={key}
                        className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm animate-pulse"
                      >
                        <div className="aspect-[4/3] rounded-xl bg-slate-200" />
                        <div className="mt-4 h-4 w-1/3 rounded bg-slate-200" />
                        <div className="mt-2 h-5 w-3/4 rounded bg-slate-200" />
                        <div className="mt-2 h-4 w-full rounded bg-slate-200" />
                        <div className="mt-6 flex justify-between">
                          <div className="h-6 w-1/4 rounded bg-slate-200" />
                          <div className="h-8 w-1/3 rounded bg-slate-200" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* State: Error */}
                {!loading && error && (
                  <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                      Unable to load travel experiences
                    </h2>
                    <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
                      {error}
                    </p>
                    <button
                      type="button"
                      onClick={loadTours}
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Try again
                    </button>
                  </div>
                )}

                {/* State: Content */}
                {!loading && !error && filteredTours.length > 0 && (
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredTours.map((tour) => (
                      <TourCard
                        key={tour.id}
                        tour={tour}
                      />
                    ))}
                  </div>
                )}

                {/* State: Empty results */}
                {!loading && !error && filteredTours.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                    <h2 className="text-lg font-semibold text-slate-900">
                      No tours found
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                      No travel experiences match your selected filters or search terms.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </section>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/tours/")({
  component: ToursPage,
});
