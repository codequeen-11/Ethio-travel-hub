
import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";

// import { tours } from "#/data/tours";
import { getTours, type Tour } from "#/lib/tours";
import { TourCard } from "#/components/tours/TourCard";
import { TourSearch } from "#/components/tours/TourSearch";
import { TourFilters } from "#/components/tours/TourFilters";

function ToursPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [duration, setDuration] = useState("all");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("popular");

  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

useEffect(() => {
  async function loadTours() {
    try {
      setLoading(true);

      const response = await getTours();

      setTours(response.data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to load tours",
      );
    } finally {
      setLoading(false);
    }
  }

  loadTours();
}, []);

  const filteredTours = useMemo(() => {
    let result = tours.filter((tour) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        tour.title.toLowerCase().includes(query) ||
        tour.destination.toLowerCase().includes(query) ||
        tour.category.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" ||
        tour.category === category;

      const matchesDuration =
        duration === "all" ||
        (duration === "short" &&
          tour.durationDays <= 3) ||
        (duration === "medium" &&
          tour.durationDays >= 4 &&
          tour.durationDays <= 7) ||
        (duration === "long" &&
          tour.durationDays >= 8);

      const matchesPrice =
      price === "all" ||
  (price === "under100" &&
    Number(tour.price) < 100) ||
  (price === "100-300" &&
    Number(tour.price) >= 100 &&
    Number(tour.price) <= 300) ||
  (price === "300+" &&
    Number(tour.price) > 300);
        // price === "all" ||
        // (price === "under100" && tour.price < 100) ||
        // (price === "100-300" &&
        //   tour.price >= 100 &&
        //   tour.price <= 300) ||
        // (price === "300+" && tour.price > 300);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDuration &&
        matchesPrice
      );
    });

    result = [...result].sort((a, b) => {
      // if (sort === "price-low") {
      //   return a.price - b.price;
      // }

      // if (sort === "price-high") {
      //   return b.price - a.price;
      // }

      // if (sort === "rating") {
      //   return b.rating - a.rating;
      // }
      if (sort === "price-low") {
    return Number(a.price) - Number(b.price);
  }

  if (sort === "price-high") {
    return Number(b.price) - Number(a.price);
  }

  if (sort === "rating") {
    return Number(b.rating) - Number(a.rating);
  }

      return Number(b.featured) - Number(a.featured);
    });

    return result;
  }, [search, category, duration, price, sort]);
  
  if (loading) {
  return (
    <MarketingLayout>
      <main className="flex min-h-screen items-center justify-center bg-slate-50 pt-20">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-700" />

          <p className="mt-4 text-sm text-slate-500">
            Discovering amazing tours...
          </p>
        </div>
      </main>
    </MarketingLayout>
  );
}

if (error) {
  return (
    <MarketingLayout>
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 pt-20">
        <div className="max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">
            Unable to load tours
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {error}
          </p>
        </div>
      </main>
    </MarketingLayout>
  );
}
  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20">
        {/* Header */}
        <section className="border-b border-slate-200 bg-white">
          <Container>
            <div className="py-14 sm:py-16">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                  Explore Ethiopia
                </p>

                <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Find your next adventure
                </h1>

                <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                  Discover tours, cultural experiences, adventures,
                  and unforgettable journeys across Ethiopia.
                </p>
              </div>

              {/* Search */}
              <div className="mt-8 max-w-3xl">
                <TourSearch
                  value={search}
                  onChange={setSearch}
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Marketplace */}
        <Container>
          <div className="py-8 sm:py-10">
            {/* Mobile controls */}
            <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>

              <select
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value)
                }
                className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-sm outline-none"
              >
                <option value="popular">
                  Most popular
                </option>

                <option value="rating">
                  Highest rated
                </option>

                <option value="price-low">
                  Lowest price
                </option>

                <option value="price-high">
                  Highest price
                </option>
              </select>
            </div>

            <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
              {/* Desktop filters */}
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

              {/* Results */}
              <section>
                <div className="mb-6 hidden items-center justify-between lg:flex">
                  <div>
                    <p className="text-sm text-slate-500">
                      Showing{" "}
                      <span className="font-semibold text-slate-900">
                        {filteredTours.length}
                      </span>{" "}
                      experiences
                    </p>
                  </div>

                  <select
                    value={sort}
                    onChange={(event) =>
                      setSort(event.target.value)
                    }
                    className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-500"
                  >
                    <option value="popular">
                      Most popular
                    </option>

                    <option value="rating">
                      Highest rated
                    </option>

                    <option value="price-low">
                      Lowest price
                    </option>

                    <option value="price-high">
                      Highest price
                    </option>
                  </select>
                </div>

                {filteredTours.length > 0 ? (
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredTours.map((tour) => (
                      <TourCard
                        key={tour.id}
                        tour={tour}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                    <h2 className="text-lg font-semibold text-slate-900">
                      No tours found
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Try changing your search or filters.
                    </p>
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