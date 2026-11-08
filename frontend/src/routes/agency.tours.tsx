import { useEffect, useState } from "react";
import {
  AlertCircle,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Tag,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "#/components/ui/Button";
import {
  createTour,
  deleteTour,
  getAgencyTours,
  type AgencyTour,
  type CreateTourPayload,
} from "#/lib/agency";

export const Route = createFileRoute("/agency/tours")({
  component: AgencyToursPage,
});

const CATEGORIES = [
  { value: "CULTURE", label: "Culture & Heritage" },
  { value: "ADVENTURE", label: "Adventure & Trekking" },
  { value: "NATURE", label: "Nature & Landscapes" },
  { value: "WILDLIFE", label: "Wildlife & Safari" },
  { value: "HISTORY", label: "Historical & Ancient" },
] as const;

const PRESET_IMAGES = [
  {
    name: "Simien Mountains",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Lalibela Rock Churches",
    url: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Danakil Depression",
    url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Bale Alpine Wilderness",
    url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
  },
];

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function AgencyToursPage() {
  const [tours, setTours] = useState<AgencyTour[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form State
  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formDestination, setFormDestination] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formCategory, setFormCategory] = useState<
    "CULTURE" | "ADVENTURE" | "NATURE" | "WILDLIFE" | "HISTORY"
  >("ADVENTURE");
  const [formPrice, setFormPrice] = useState("450");
  const [formDuration, setFormDuration] = useState("4");
  const [formGroupSize, setFormGroupSize] = useState("Max 8 people");
  const [formDifficulty, setFormDifficulty] = useState("Moderate");
  const [formImageUrl, setFormImageUrl] = useState(PRESET_IMAGES[0].url);
  const [formDescription, setFormDescription] = useState("");
  const [formIncluded, setFormIncluded] = useState(
    "Certified local mountain guide, 4x4 transportation, Park entrance permits, Camping equipment",
  );
  const [formExcluded, setFormExcluded] = useState(
    "International flights, Personal travel insurance, Alcoholic beverages",
  );
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const loadTours = async (isManual = false) => {
    try {
      if (isManual) setRefreshing(true);
      else setLoading(true);
      setError(null);
      const res = await getAgencyTours();
      setTours(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tour listings");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadTours();
  }, []);

  const handleTitleChange = (val: string) => {
    setFormTitle(val);
    setFormSlug(generateSlug(val));
  };

  const handleCreateTour = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formDestination || !formDescription || !formSlug) {
      setFormError("Please fill in all required fields (Title, Destination, Description).");
      return;
    }

    const priceNum = Number(formPrice);
    const durationNum = Number(formDuration);

    if (isNaN(priceNum) || priceNum < 0) {
      setFormError("Price must be a valid number greater than or equal to 0.");
      return;
    }

    if (isNaN(durationNum) || durationNum < 1) {
      setFormError("Duration must be at least 1 day.");
      return;
    }

    try {
      setFormSubmitting(true);
      setFormError(null);

      const payload: CreateTourPayload = {
        title: formTitle.trim(),
        slug: formSlug.trim() || generateSlug(formTitle),
        destination: formDestination.trim(),
        location: formLocation.trim() || formDestination.trim(),
        category: formCategory,
        price: priceNum,
        durationDays: Math.round(durationNum),
        groupSize: formGroupSize.trim() || "Max 10 travelers",
        difficulty: formDifficulty,
        imageUrl: formImageUrl.trim() || undefined,
        description: formDescription.trim(),
        longDescription: formDescription.trim(),
        includedItems: formIncluded
          ? formIncluded.split(",").map((s) => s.trim()).filter(Boolean)
          : undefined,
        excludedItems: formExcluded
          ? formExcluded.split(",").map((s) => s.trim()).filter(Boolean)
          : undefined,
      };

      await createTour(payload);
      setIsModalOpen(false);

      // Reset form
      setFormTitle("");
      setFormSlug("");
      setFormDestination("");
      setFormDescription("");

      // Reload list
      await loadTours(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to create tour listing");
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDeleteTour = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to remove the tour "${title}"? This cannot be undone.`)) {
      return;
    }

    try {
      setDeletingId(id);
      await deleteTour(id);
      setTours((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete tour");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredTours = tours.filter((t) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      t.title.toLowerCase().includes(q) ||
      t.destination.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top action row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            My Tour Listings
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Publish, edit, and monitor your agency&apos;s Ethiopian tour packages on the live marketplace.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => loadTours(true)}
            disabled={refreshing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>

          <Button
            size="sm"
            onClick={() => {
              setFormError(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-teal-700 hover:bg-teal-800"
          >
            <Plus className="h-4 w-4" />
            Add New Tour
          </Button>
        </div>
      </div>

      {/* Search and summary bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, destination, category..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-100 sm:text-sm"
          />
        </div>

        <div className="text-xs text-slate-500">
          Showing <strong>{filteredTours.length}</strong> of <strong>{tours.length}</strong> listings
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex h-72 flex-col items-center justify-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
          <p className="text-sm font-medium text-slate-500">Loading your tour packages...</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-red-500" />
          <h3 className="mt-2 text-base font-semibold text-red-800">Error loading tours</h3>
          <p className="mt-1 text-sm text-red-600">{error}</p>
          <Button onClick={() => loadTours()} className="mt-4">
            Try Again
          </Button>
        </div>
      ) : filteredTours.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <Compass className="mx-auto h-12 w-12 text-slate-300" />
          <h4 className="mt-3 text-base font-semibold text-slate-800">No tours found</h4>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            {search
              ? `No tours match "${search}". Try clearing your search.`
              : "You haven't published any tours yet. Click below to add your first itinerary!"}
          </p>
          {!search && (
            <Button
              onClick={() => setIsModalOpen(true)}
              className="mt-5 inline-flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Publish First Tour
            </Button>
          )}
        </div>
      ) : (
        /* Tours Grid */
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTours.map((tour) => {
            const isDeleting = deletingId === tour.id;
            return (
              <div
                key={tour.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Image & Category */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  {tour.imageUrl ? (
                    <img
                      src={tour.imageUrl}
                      alt={tour.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
                      <ImageIcon className="h-10 w-10" />
                    </div>
                  )}

                  <div className="absolute left-3 top-3">
                    <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                      {tour.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3">
                    <span className="rounded-full bg-teal-950/85 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                      ${Number(tour.price).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Tour Info */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-teal-600" />
                    {tour.destination}
                  </div>

                  <h3 className="mt-2 line-clamp-2 text-base font-bold text-slate-900">
                    {tour.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {tour.description}
                  </p>

                  {/* Metadata Chips */}
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {tour.durationDays} {tour.durationDays === 1 ? "day" : "days"}
                    </span>

                    <span className="inline-flex items-center gap-1">
                      <CalendarCheck className="h-3.5 w-3.5 text-slate-400" />
                      {tour._count?.bookings || 0} Bookings
                    </span>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                    <Link
                      to="/tours/$tourId"
                      params={{ tourId: tour.slug || tour.id }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      View Live Tour
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDeleteTour(tour.id, tour.title)}
                      disabled={isDeleting}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition hover:text-red-600"
                      title="Remove this tour listing"
                    >
                      {isDeleting ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-red-500" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                      )}
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE TOUR MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Publish New Tour Package</h3>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Add an authentic Ethiopian itinerary for worldwide travelers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreateTour} className="mt-5 space-y-4 max-h-[75vh] overflow-y-auto pr-1">
              {/* Title */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Tour Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Simien Mountains 5-Day Alpine Trek"
                  value={formTitle}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              {/* Slug Preview */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  URL Slug Preview
                </label>
                <div className="mt-1.5 flex items-center gap-1 rounded-xl bg-slate-50 px-3.5 py-2 text-xs font-mono text-slate-600 border border-slate-200">
                  <span>/tours/</span>
                  <input
                    type="text"
                    value={formSlug}
                    onChange={(e) => setFormSlug(e.target.value)}
                    className="flex-1 bg-transparent font-mono outline-none text-teal-700 font-semibold"
                  />
                </div>
              </div>

              {/* Destination and Category */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Destination Region *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Simien Mountains, Lalibela, Danakil"
                    value={formDestination}
                    onChange={(e) => setFormDestination(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Category *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) =>
                      setFormCategory(
                        e.target.value as "CULTURE" | "ADVENTURE" | "NATURE" | "WILDLIFE" | "HISTORY",
                      )
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price and Duration */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Price per Person (USD) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Duration (Days) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formDuration}
                    onChange={(e) => setFormDuration(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Difficulty
                  </label>
                  <select
                    value={formDifficulty}
                    onChange={(e) => setFormDifficulty(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Challenging">Challenging</option>
                  </select>
                </div>
              </div>

              {/* Group Size and Specific Location */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Group Size
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Max 8 people, Private or Small Group"
                    value={formGroupSize}
                    onChange={(e) => setFormGroupSize(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Specific Location / Region
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Amhara Region, Northern Ethiopia"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>
              </div>

              {/* Image URL & Preset Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Cover Photo Image URL
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formImageUrl}
                  onChange={(e) => setFormImageUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400">Quick presets:</span>
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setFormImageUrl(preset.url)}
                      className={`rounded-lg px-2 py-0.5 text-xs font-medium border transition ${
                        formImageUrl === preset.url
                          ? "bg-teal-50 border-teal-300 text-teal-800 font-semibold"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Tour Description *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe the adventure highlights, scenic routes, accommodations, and unique cultural encounters..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              {/* Included Items */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Included Amenities (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="Certified guide, 4x4 Jeep transport, Park permits, Lodging"
                  value={formIncluded}
                  onChange={(e) => setFormIncluded(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              {/* Excluded Items */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Excluded Items (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="International flights, Personal expenses, Alcohol"
                  value={formExcluded}
                  onChange={(e) => setFormExcluded(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              {/* Form buttons */}
              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  disabled={formSubmitting}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={formSubmitting}
                  className="bg-teal-700 hover:bg-teal-800 flex items-center gap-2"
                >
                  {formSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Publish Tour
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

