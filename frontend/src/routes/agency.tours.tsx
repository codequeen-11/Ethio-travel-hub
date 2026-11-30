import { useEffect, useState } from "react";
import {
  AlertCircle,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Info,
  ListChecks,
  Loader2,
  MapPin,
  Pencil,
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
  updateTour,
  type AgencyTour,
  type CreateTourPayload,
  type ItineraryItem,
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

const SUGGESTED_INCLUSIONS = [
  "Certified English-speaking guide",
  "4x4 Toyota Land Cruiser with AC",
  "All National Park entry permits",
  "All hotel & eco-lodge accommodation",
  "All meals (Breakfast, Lunch, Dinner)",
  "Airport arrival and departure transfers",
  "Camping & cooking equipment",
  "Armed scout & local community guides",
  "Bottled spring water throughout trip",
];

const SUGGESTED_EXCLUSIONS = [
  "International airfare",
  "Personal travel & medical insurance",
  "Alcoholic drinks and beverages",
  "Tips and gratuities for guides & drivers",
  "Souvenirs and personal expenses",
  "Optional activity fees",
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
  const [editingTour, setEditingTour] = useState<AgencyTour | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Modal Tab State: GENERAL | ITINERARY | INCLUSIONS
  const [activeModalTab, setActiveModalTab] = useState<"GENERAL" | "ITINERARY" | "INCLUSIONS">(
    "GENERAL",
  );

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
  const [formLongDescription, setFormLongDescription] = useState("");

  // Itinerary Builder State
  const [formItinerary, setFormItinerary] = useState<
    { day: number; title: string; description: string }[]
  >([]);

  // Perks State
  const [formIncludedItems, setFormIncludedItems] = useState<string[]>([]);
  const [newIncludedInput, setNewIncludedInput] = useState("");
  const [formExcludedItems, setFormExcludedItems] = useState<string[]>([]);
  const [newExcludedInput, setNewExcludedInput] = useState("");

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

  const openCreateModal = () => {
    setEditingTour(null);
    setFormTitle("");
    setFormSlug("");
    setFormDestination("");
    setFormLocation("");
    setFormCategory("ADVENTURE");
    setFormPrice("450");
    setFormDuration("4");
    setFormGroupSize("Max 8 people");
    setFormDifficulty("Moderate");
    setFormImageUrl(PRESET_IMAGES[0].url);
    setFormDescription("");
    setFormLongDescription("");
    setFormItinerary([
      {
        day: 1,
        title: "Arrival & Orientation",
        description: "Welcome to Ethiopia! Meet your guide, transfer to hotel, and explore local culture.",
      },
      {
        day: 2,
        title: "Scenic Excursion & Highlights",
        description: "Full day guided discovery of breathtaking landscapes and historic heritage.",
      },
    ]);
    setFormIncludedItems([
      "Certified English-speaking guide",
      "4x4 Toyota Land Cruiser with AC",
      "All National Park entry permits",
    ]);
    setFormExcludedItems([
      "International airfare",
      "Personal travel & medical insurance",
      "Alcoholic drinks and beverages",
    ]);
    setActiveModalTab("GENERAL");
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (tour: AgencyTour) => {
    setEditingTour(tour);
    setFormTitle(tour.title);
    setFormSlug(tour.slug);
    setFormDestination(tour.destination);
    setFormLocation(tour.location || tour.destination);
    setFormCategory(tour.category);
    setFormPrice(String(tour.price));
    setFormDuration(String(tour.durationDays));
    setFormGroupSize(tour.groupSize || "Max 8 people");
    setFormDifficulty(tour.difficulty || "Moderate");
    setFormImageUrl(tour.imageUrl || PRESET_IMAGES[0].url);
    setFormDescription(tour.description);
    setFormLongDescription(tour.longDescription || tour.description);

    // Populate Itinerary
    if (tour.itinerary && tour.itinerary.length > 0) {
      setFormItinerary(
        tour.itinerary.map((item, idx) => ({
          day: item.day || idx + 1,
          title: item.title,
          description: item.description,
        })),
      );
    } else {
      setFormItinerary([]);
    }

    // Populate Inclusions & Exclusions
    if (tour.includedItems && tour.includedItems.length > 0) {
      setFormIncludedItems(tour.includedItems.map((i) => i.item));
    } else {
      setFormIncludedItems([]);
    }

    if (tour.excludedItems && tour.excludedItems.length > 0) {
      setFormExcludedItems(tour.excludedItems.map((i) => i.item));
    } else {
      setFormExcludedItems([]);
    }

    setActiveModalTab("GENERAL");
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setFormTitle(val);
    if (!editingTour) {
      setFormSlug(generateSlug(val));
    }
  };

  // Itinerary Builder actions
  const addItineraryDay = () => {
    const nextDayNum = formItinerary.length + 1;
    setFormItinerary((prev) => [
      ...prev,
      {
        day: nextDayNum,
        title: `Day ${nextDayNum} Highlights`,
        description: `Detailed itinerary schedule, activities, scenic views, and meal plans for Day ${nextDayNum}.`,
      },
    ]);
  };

  const updateItineraryDay = (
    index: number,
    field: "title" | "description",
    val: string,
  ) => {
    setFormItinerary((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: val } : item)),
    );
  };

  const removeItineraryDay = (index: number) => {
    setFormItinerary((prev) =>
      prev
        .filter((_, idx) => idx !== index)
        .map((item, idx) => ({ ...item, day: idx + 1 })),
    );
  };

  const moveItineraryDay = (index: number, direction: "up" | "down") => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === formItinerary.length - 1)
    ) {
      return;
    }
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    const newItems = [...formItinerary];
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;

    // Re-index days sequentially
    setFormItinerary(newItems.map((item, idx) => ({ ...item, day: idx + 1 })));
  };

  const autoGenerateDaysForDuration = () => {
    const daysCount = parseInt(formDuration, 10) || 1;
    const items = [];
    for (let i = 1; i <= daysCount; i++) {
      items.push({
        day: i,
        title:
          i === 1
            ? "Arrival & Welcome Briefing"
            : i === daysCount
              ? "Return Journey & Farewell Dinner"
              : `Day ${i} Exploration & Adventure`,
        description:
          i === 1
            ? "Arrive at destination, meet the expedition team, equipment check, and dinner."
            : i === daysCount
              ? "Scenic morning photography, commemorative souvenir visit, and airport transfer."
              : `Exciting full-day guided excursion through the region with local cultural encounters.`,
      });
    }
    setFormItinerary(items);
  };

  // Inclusions & Exclusions actions
  const addIncludedItem = (itemToAdd: string) => {
    const trimmed = itemToAdd.trim();
    if (!trimmed || formIncludedItems.includes(trimmed)) return;
    setFormIncludedItems((prev) => [...prev, trimmed]);
    setNewIncludedInput("");
  };

  const removeIncludedItem = (index: number) => {
    setFormIncludedItems((prev) => prev.filter((_, i) => i !== index));
  };

  const addExcludedItem = (itemToAdd: string) => {
    const trimmed = itemToAdd.trim();
    if (!trimmed || formExcludedItems.includes(trimmed)) return;
    setFormExcludedItems((prev) => [...prev, trimmed]);
    setNewExcludedInput("");
  };

  const removeExcludedItem = (index: number) => {
    setFormExcludedItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveTour = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formDestination || !formDescription || !formSlug) {
      setFormError("Please fill in all required fields (Title, Destination, Description, Slug).");
      setActiveModalTab("GENERAL");
      return;
    }

    const priceNum = Number(formPrice);
    const durationNum = Number(formDuration);

    if (isNaN(priceNum) || priceNum < 0) {
      setFormError("Price must be a valid number greater than or equal to 0.");
      setActiveModalTab("GENERAL");
      return;
    }

    if (isNaN(durationNum) || durationNum < 1) {
      setFormError("Duration must be at least 1 day.");
      setActiveModalTab("GENERAL");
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
        longDescription: formLongDescription.trim() || formDescription.trim(),
        itinerary: formItinerary.length > 0 ? formItinerary : undefined,
        includedItems: formIncludedItems.length > 0 ? formIncludedItems : undefined,
        excludedItems: formExcludedItems.length > 0 ? formExcludedItems : undefined,
      };

      if (editingTour) {
        await updateTour(editingTour.id, payload);
      } else {
        await createTour(payload);
      }

      setIsModalOpen(false);
      await loadTours(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to save tour package");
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
            Publish, edit itineraries, customize inclusions, and monitor your agency&apos;s Ethiopian tour packages.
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
            onClick={openCreateModal}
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
            <Button onClick={openCreateModal} className="mt-5 inline-flex items-center gap-2">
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
            const itineraryCount = tour.itinerary?.length || 0;
            const perksCount =
              (tour.includedItems?.length || 0) + (tour.excludedItems?.length || 0);

            return (
              <div
                key={tour.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Image & Badges */}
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
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-0.5 border border-slate-200/60 font-medium">
                      <Clock className="h-3 w-3 text-slate-400" />
                      {tour.durationDays} {tour.durationDays === 1 ? "day" : "days"}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 border border-teal-200/60 text-teal-800 font-medium">
                      <Calendar className="h-3 w-3 text-teal-600" />
                      {itineraryCount > 0 ? `${itineraryCount}-day schedule` : "No itinerary"}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-0.5 border border-slate-200/60 font-medium">
                      <CalendarCheck className="h-3 w-3 text-slate-400" />
                      {tour._count?.bookings || 0} Bookings
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openEditModal(tour)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 hover:bg-teal-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit & Itinerary
                    </Button>

                    <div className="flex items-center gap-3">
                      <Link
                        to="/tours/$tourId"
                        params={{ tourId: tour.slug || tour.id }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800"
                        title="View live page on marketplace"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Preview
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDeleteTour(tour.id, tour.title)}
                        disabled={isDeleting}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition hover:text-red-600"
                        title="Remove this tour package"
                      >
                        {isDeleting ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-red-500" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TOUR EDITOR & ITINERARY BUILDER MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-3 sm:p-4 backdrop-blur-sm">
          <div className="relative flex flex-col w-full max-w-3xl max-h-[90vh] rounded-3xl bg-white shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50/70">
              <div>
                <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                  {editingTour ? `Edit Tour: ${editingTour.title}` : "Publish New Tour Package"}
                </h3>
                <p className="text-xs text-slate-500">
                  {editingTour
                    ? "Update itinerary schedule, pricing, perks, and description."
                    : "Add an authentic Ethiopian itinerary for worldwide travelers."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Tab Navigation */}
            <div className="flex border-b border-slate-200 bg-white px-6">
              <button
                type="button"
                onClick={() => setActiveModalTab("GENERAL")}
                className={`flex items-center gap-2 border-b-2 py-3 px-3 text-xs sm:text-sm font-semibold transition ${
                  activeModalTab === "GENERAL"
                    ? "border-teal-700 text-teal-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Info className="h-4 w-4" />
                General Info
              </button>

              <button
                type="button"
                onClick={() => setActiveModalTab("ITINERARY")}
                className={`flex items-center gap-2 border-b-2 py-3 px-3 text-xs sm:text-sm font-semibold transition ${
                  activeModalTab === "ITINERARY"
                    ? "border-teal-700 text-teal-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Calendar className="h-4 w-4" />
                Day-by-Day Itinerary ({formItinerary.length} Days)
              </button>

              <button
                type="button"
                onClick={() => setActiveModalTab("INCLUSIONS")}
                className={`flex items-center gap-2 border-b-2 py-3 px-3 text-xs sm:text-sm font-semibold transition ${
                  activeModalTab === "INCLUSIONS"
                    ? "border-teal-700 text-teal-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <ListChecks className="h-4 w-4" />
                Perks & Inclusions ({formIncludedItems.length + formExcludedItems.length})
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSaveTour} className="flex flex-col flex-1 overflow-hidden">
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {formError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* TAB 1: GENERAL INFO */}
                {activeModalTab === "GENERAL" && (
                  <div className="space-y-4">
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

                    {/* Slug */}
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

                    {/* Destination & Category */}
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
                              e.target.value as
                                | "CULTURE"
                                | "ADVENTURE"
                                | "NATURE"
                                | "WILDLIFE"
                                | "HISTORY",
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

                    {/* Price, Duration, Difficulty */}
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
                          Difficulty Level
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

                    {/* Group Size and Location Details */}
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
                          Specific Location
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

                    {/* Image URL & Presets */}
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
                        <span className="text-xs text-slate-400">Ethiopian landscapes:</span>
                        {PRESET_IMAGES.map((preset) => (
                          <button
                            key={preset.name}
                            type="button"
                            onClick={() => setFormImageUrl(preset.url)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition ${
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

                    {/* Short Description */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Card Summary (Short Description) *
                      </label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Brief 1-2 sentence description shown on marketplace search cards..."
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>

                    {/* Long Description */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Full Tour Overview (Detailed Description)
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Comprehensive description of the cultural journey, scenic vistas, biodiversity, and memorable encounters..."
                        value={formLongDescription}
                        onChange={(e) => setFormLongDescription(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>
                  </div>
                )}

                {/* TAB 2: DAY-BY-DAY ITINERARY BUILDER */}
                {activeModalTab === "ITINERARY" && (
                  <div className="space-y-5">
                    {/* Helper Banner */}
                    <div className="flex flex-col gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3">
                        <Calendar className="h-5 w-5 shrink-0 text-teal-700 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-bold text-teal-900">
                            Day-by-Day Expedition Schedule
                          </h4>
                          <p className="text-xs text-teal-700">
                            Build an engaging day-by-day itinerary so travelers know what to expect each day.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={autoGenerateDaysForDuration}
                          className="text-xs bg-white text-teal-800 border-teal-200 hover:bg-teal-100"
                        >
                          ⚡ Auto-fill {formDuration} Days
                        </Button>

                        <Button
                          type="button"
                          size="sm"
                          onClick={addItineraryDay}
                          className="text-xs bg-teal-700 hover:bg-teal-800 text-white flex items-center gap-1"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add Day
                        </Button>
                      </div>
                    </div>

                    {formItinerary.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center bg-slate-50/50">
                        <Clock className="mx-auto h-8 w-8 text-slate-300" />
                        <h5 className="mt-2 text-sm font-semibold text-slate-700">
                          No itinerary days configured
                        </h5>
                        <p className="mt-1 text-xs text-slate-500">
                          Click &quot;Auto-fill {formDuration} Days&quot; or &quot;Add Day&quot; to build the schedule.
                        </p>
                        <Button
                          type="button"
                          size="sm"
                          onClick={autoGenerateDaysForDuration}
                          className="mt-4 text-xs"
                        >
                          Generate {formDuration}-Day Template
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {formItinerary.map((dayItem, index) => (
                          <div
                            key={index}
                            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300"
                          >
                            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                              <div className="flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-700 text-xs font-bold text-white">
                                  {dayItem.day}
                                </span>
                                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                  Day {dayItem.day}
                                </span>
                              </div>

                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => moveItineraryDay(index, "up")}
                                  disabled={index === 0}
                                  className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
                                  title="Move day up"
                                >
                                  <ChevronUp className="h-4 w-4" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => moveItineraryDay(index, "down")}
                                  disabled={index === formItinerary.length - 1}
                                  className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
                                  title="Move day down"
                                >
                                  <ChevronDown className="h-4 w-4" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => removeItineraryDay(index)}
                                  className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                                  title="Remove this day"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>

                            <div className="mt-3 space-y-3">
                              <div>
                                <label className="block text-xs font-medium text-slate-600">
                                  Day Title
                                </label>
                                <input
                                  type="text"
                                  placeholder="e.g. Flight to Gondar & Royal Castles Tour"
                                  value={dayItem.title}
                                  onChange={(e) =>
                                    updateItineraryDay(index, "title", e.target.value)
                                  }
                                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-teal-600 focus:ring-1 focus:ring-teal-100"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-medium text-slate-600">
                                  Day Details & Activities
                                </label>
                                <textarea
                                  rows={2}
                                  placeholder="Detailed schedule, elevation, scenic viewpoints, meals included..."
                                  value={dayItem.description}
                                  onChange={(e) =>
                                    updateItineraryDay(index, "description", e.target.value)
                                  }
                                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-700 outline-none transition focus:border-teal-600 focus:ring-1 focus:ring-teal-100"
                                />
                              </div>
                            </div>
                          </div>
                        ))}

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={addItineraryDay}
                          className="w-full justify-center text-xs flex items-center gap-1.5"
                        >
                          <Plus className="h-4 w-4" />
                          Add Day {formItinerary.length + 1}
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 3: PERKS & INCLUSIONS */}
                {activeModalTab === "INCLUSIONS" && (
                  <div className="space-y-6">
                    {/* Included Items */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">
                              Included Amenities & Perks
                            </h4>
                            <p className="text-xs text-slate-500">
                              What is provided in the tour package price.
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                          {formIncludedItems.length} perks
                        </span>
                      </div>

                      {/* Current Included Pills */}
                      <div className="flex flex-wrap gap-2">
                        {formIncludedItems.map((item, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 border border-emerald-200"
                          >
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            {item}
                            <button
                              type="button"
                              onClick={() => removeIncludedItem(idx)}
                              className="ml-1 text-emerald-400 hover:text-emerald-900"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </span>
                        ))}
                      </div>

                      {/* Add Custom Included */}
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Type custom amenity and press enter or click Add..."
                          value={newIncludedInput}
                          onChange={(e) => setNewIncludedInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addIncludedItem(newIncludedInput);
                            }
                          }}
                          className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none transition focus:border-teal-600"
                        />
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => addIncludedItem(newIncludedInput)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
                        >
                          Add
                        </Button>
                      </div>

                      {/* Quick Suggestions */}
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Quick Suggestions:
                        </span>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {SUGGESTED_INCLUSIONS.filter(
                            (s) => !formIncludedItems.includes(s),
                          ).map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => addIncludedItem(s)}
                              className="rounded-lg bg-slate-50 px-2 py-1 text-xs text-slate-600 border border-slate-200 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-800 transition"
                            >
                              + {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Excluded Items */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div className="flex items-center gap-2">
                          <X className="h-5 w-5 text-red-500" />
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">
                              Excluded Items (Not Included)
                            </h4>
                            <p className="text-xs text-slate-500">
                              Items the traveler is expected to pay or arrange themselves.
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                          {formExcludedItems.length} exclusions
                        </span>
                      </div>

                      {/* Current Excluded Pills */}
                      <div className="flex flex-wrap gap-2">
                        {formExcludedItems.map((item, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-900 border border-red-200"
                          >
                            <X className="h-3.5 w-3.5 text-red-500" />
                            {item}
                            <button
                              type="button"
                              onClick={() => removeExcludedItem(idx)}
                              className="ml-1 text-red-400 hover:text-red-900"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </span>
                        ))}
                      </div>

                      {/* Add Custom Excluded */}
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Type custom exclusion and press enter or click Add..."
                          value={newExcludedInput}
                          onChange={(e) => setNewExcludedInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addExcludedItem(newExcludedInput);
                            }
                          }}
                          className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none transition focus:border-teal-600"
                        />
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => addExcludedItem(newExcludedInput)}
                          className="bg-red-600 hover:bg-red-700 text-white text-xs"
                        >
                          Add
                        </Button>
                      </div>

                      {/* Quick Suggestions */}
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Quick Suggestions:
                        </span>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {SUGGESTED_EXCLUSIONS.filter(
                            (s) => !formExcludedItems.includes(s),
                          ).map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => addExcludedItem(s)}
                              className="rounded-lg bg-slate-50 px-2 py-1 text-xs text-slate-600 border border-slate-200 hover:bg-red-50 hover:border-red-300 hover:text-red-800 transition"
                            >
                              + {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer Controls */}
              <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4 bg-slate-50/70">
                <div className="flex items-center gap-2">
                  {activeModalTab === "GENERAL" ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveModalTab("ITINERARY")}
                    >
                      Next: Itinerary Builder →
                    </Button>
                  ) : activeModalTab === "ITINERARY" ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveModalTab("INCLUSIONS")}
                    >
                      Next: Perks & Inclusions →
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveModalTab("GENERAL")}
                    >
                      ← Back to General Info
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-3">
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
                    className="bg-teal-700 hover:bg-teal-800 flex items-center gap-2 text-white"
                  >
                    {formSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        {editingTour ? "Save Changes" : "Publish Tour"}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
