import { useMemo, useState } from "react";
import { ArrowRight, Compass, MapPin, Sparkles } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { destinations, type Destination } from "#/data/destinations";

function DestinationsPage() {
  const [selectedRegion, setSelectedRegion] = useState("all");

  const regions = useMemo(() => {
    const list = Array.from(new Set(destinations.map((d) => d.region)));
    return ["all", ...list];
  }, []);

  const filteredDestinations = useMemo(() => {
    if (selectedRegion === "all") return destinations;
    return destinations.filter(
      (d) => d.region.toLowerCase() === selectedRegion.toLowerCase(),
    );
  }, [selectedRegion]);

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20">
        {/* Header Hero */}
        <section className="border-b border-slate-200 bg-white">
          <Container>
            <div className="py-14 sm:py-18">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
                  <Compass className="h-3.5 w-3.5" />
                  Destinations of Ethiopia
                </div>

                <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Land of Origins & Natural Wonders
                </h1>

                <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                  From the dramatic peaks of the Simien Mountains to the ancient rock-hewn sanctuaries of Lalibela and the vibrant streets of Addis Ababa, discover the landscapes and heritage that make Ethiopia unique.
                </p>
              </div>

              {/* Region filter pills */}
              <div className="mt-8 flex flex-wrap gap-2">
                {regions.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                      selectedRegion === region
                        ? "bg-teal-700 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {region === "all" ? "All Regions" : region}
                  </button>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Destination Grid */}
        <Container>
          <div className="py-12 sm:py-16">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredDestinations.map((destination) => (
                <article
                  key={destination.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm">
                      {destination.region}
                    </span>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="flex items-center gap-1.5 text-xs text-teal-300 font-medium">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>Ethiopia</span>
                      </div>

                      <h3 className="mt-1 text-2xl font-bold">
                        {destination.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm leading-6 text-slate-600">
                      {destination.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-500">
                        {destination.tours} tours available
                      </span>

                      <Link
                        to="/tours"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition hover:text-teal-800"
                      >
                        Explore tours
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Travel Guide Callout */}
            <div className="mt-16 overflow-hidden rounded-3xl bg-teal-900 text-white shadow-lg">
              <div className="p-8 sm:p-12 lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-teal-800 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    Travel Tips & Seasons
                  </div>

                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    When is the best time to visit?
                  </h2>

                  <p className="mt-4 text-base text-teal-100 leading-7">
                    The dry season from <strong>October through March</strong> offers clear skies and sunny days, ideal for trekking the Simien Mountains and celebrating cultural festivals like Timkat in Gondar and Lalibela.
                  </p>
                </div>

                <div className="mt-8 lg:mt-0 flex flex-col sm:flex-row gap-4">
                  <div className="rounded-2xl bg-teal-800/80 p-5 flex-1 border border-teal-700/50">
                    <p className="font-semibold text-white">Northern Circuit</p>
                    <p className="mt-1 text-xs text-teal-200 leading-5">
                      Historic castles, rock churches, and dramatic alpine scenery.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-teal-800/80 p-5 flex-1 border border-teal-700/50">
                    <p className="font-semibold text-white">Southern Rift & East</p>
                    <p className="mt-1 text-xs text-teal-200 leading-5">
                      Unique cultural heritage, Danakil volcanics, and Bale wilderness.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/destinations")({
  component: DestinationsPage,
});

