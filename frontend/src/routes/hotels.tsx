import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  BedDouble,
  Car,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Star,
  Users,
  X,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { getStoredUser } from "#/lib/auth";
import { convertUSD, formatPrice, useCurrency } from "#/lib/currency";
import {
  getAccommodations,
  getTransports,
  submitHospitalityInquiry,
  type Accommodation,
  type AccommodationType,
  type TransportOption,
  type VehicleType,
} from "#/lib/hospitality";

export const Route = createFileRoute("/hotels")({
  component: HotelsAndTransportPage,
});

const STAY_TYPE_LABELS: Record<AccommodationType, string> = {
  ECO_LODGE: "Eco-Lodge",
  BOUTIQUE_HOTEL: "Boutique Hotel",
  RESORT: "Lakeside Resort",
  GUESTHOUSE: "Guesthouse",
};

const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  FOUR_BY_FOUR: "4x4 Expedition",
  MINIBUS: "Group Minibus",
  AIRPORT_SHUTTLE: "Airport Shuttle",
  SUV: "Executive SUV",
};

function HotelsAndTransportPage() {
  const [currency] = useCurrency();
  const [activeTab, setActiveTab] = useState<"STAYS" | "TRANSPORT">("STAYS");

  const [stays, setStays] = useState<Accommodation[]>([]);
  const [transports, setTransports] = useState<TransportOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [stayTypeFilter, setStayTypeFilter] = useState("all");
  const [vehicleFilter, setVehicleFilter] = useState("all");

  // Inquiry modal state
  const [selectedStay, setSelectedStay] = useState<Accommodation | null>(null);
  const [selectedTransport, setSelectedTransport] =
    useState<TransportOption | null>(null);

  const [travelerName, setTravelerName] = useState("");
  const [travelerEmail, setTravelerEmail] = useState("");
  const [checkInDate, setCheckInDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 10);
    return d.toISOString().split("T")[0];
  });
  const [durationUnits, setDurationUnits] = useState(2);
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState<{
    message: string;
    reference: string;
    estimatedTotalUSD: number;
  } | null>(null);

  const loadListings = async () => {
    try {
      setLoading(true);
      setError(null);
      const [staysRes, transportsRes] = await Promise.all([
        getAccommodations(),
        getTransports(),
      ]);
      setStays(staysRes);
      setTransports(transportsRes);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load stays and transport listings",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadListings();
    const user = getStoredUser();
    if (user) {
      setTravelerName(user.fullName);
      setTravelerEmail(user.email);
    }
  }, []);

  const filteredStays = useMemo(() => {
    return stays.filter((s) => {
      if (stayTypeFilter !== "all" && s.type !== stayTypeFilter) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [stays, search, stayTypeFilter]);

  const filteredTransports = useMemo(() => {
    return transports.filter((t) => {
      if (vehicleFilter !== "all" && t.vehicleType !== vehicleFilter) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    });
  }, [transports, search, vehicleFilter]);

  const openStayModal = (stay: Accommodation) => {
    setSelectedStay(stay);
    setSelectedTransport(null);
    setDurationUnits(2);
    setGuests(2);
    setNotes(`Booking request for ${stay.name} (${stay.region}).`);
    setInquiryError(null);
    setInquirySuccess(null);
  };

  const openTransportModal = (transport: TransportOption) => {
    setSelectedTransport(transport);
    setSelectedStay(null);
    setDurationUnits(3);
    setGuests(Math.min(4, transport.capacity));
    setNotes(`Vehicle charter request for ${transport.title}.`);
    setInquiryError(null);
    setInquirySuccess(null);
  };

  const closeModal = () => {
    setSelectedStay(null);
    setSelectedTransport(null);
  };

  const activeModalItem = selectedStay || selectedTransport;
  const activeRateUSD = selectedStay
    ? selectedStay.pricePerNightUSD
    : selectedTransport
      ? selectedTransport.dailyRateUSD
      : 0;

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalItem) return;

    if (!travelerName.trim() || !travelerEmail.trim() || !checkInDate) {
      setInquiryError("Please fill in your name, email, and preferred date.");
      return;
    }

    try {
      setSubmitting(true);
      setInquiryError(null);

      const res = await submitHospitalityInquiry({
        listingType: selectedStay ? "ACCOMMODATION" : "TRANSPORT",
        listingId: activeModalItem.id,
        travelerName: travelerName.trim(),
        travelerEmail: travelerEmail.trim(),
        checkInDate: new Date(checkInDate).toISOString(),
        durationUnits: Number(durationUnits),
        guests: Number(guests),
        notes: notes.trim() || undefined,
      });

      setInquirySuccess({
        message: res.message,
        reference: res.inquiry.id.slice(0, 8).toUpperCase(),
        estimatedTotalUSD: res.inquiry.estimatedTotalUSD,
      });
    } catch (err) {
      setInquiryError(
        err instanceof Error ? err.message : "Failed to submit reservation request",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20 pb-20">
        {/* Hero Header */}
        <section className="border-b border-slate-200 bg-white">
          <Container>
            <div className="py-12 sm:py-16">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800 border border-teal-200/70">
                  <BedDouble className="h-3.5 w-3.5" />
                  Hotels, Eco-Lodges & 4x4 Transport
                </div>

                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Curated Ethiopian Stays & Expedition Vehicles
                </h1>

                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  Reserve cliffside eco-lodges, lakeside resorts, airport transfers, and driver-equipped 4x4 Land Cruisers vetted by our partner network.
                </p>
              </div>

              {/* Main Switch Tabs + Search */}
              <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("STAYS")}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                      activeTab === "STAYS"
                        ? "bg-white text-teal-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <BedDouble className="h-4 w-4" />
                    Hotels & Eco-Lodges ({stays.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("TRANSPORT")}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                      activeTab === "TRANSPORT"
                        ? "bg-white text-teal-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Car className="h-4 w-4" />
                    4x4 & Transfers ({transports.length})
                  </button>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={
                        activeTab === "STAYS"
                          ? "Search lodge, city, region..."
                          : "Search vehicle, airport, region..."
                      }
                      className="min-h-10 w-full rounded-xl border border-slate-300 bg-white py-2 pl-10 pr-4 text-xs sm:text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>

                  {activeTab === "STAYS" ? (
                    <select
                      value={stayTypeFilter}
                      onChange={(e) => setStayTypeFilter(e.target.value)}
                      aria-label="Filter accommodation type"
                      className="min-h-10 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 outline-none focus:border-teal-600"
                    >
                      <option value="all">All Property Types</option>
                      <option value="ECO_LODGE">Eco-Lodges</option>
                      <option value="BOUTIQUE_HOTEL">Boutique Hotels</option>
                      <option value="RESORT">Resorts</option>
                      <option value="GUESTHOUSE">Guesthouses</option>
                    </select>
                  ) : (
                    <select
                      value={vehicleFilter}
                      onChange={(e) => setVehicleFilter(e.target.value)}
                      aria-label="Filter vehicle type"
                      className="min-h-10 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 outline-none focus:border-teal-600"
                    >
                      <option value="all">All Vehicle Types</option>
                      <option value="FOUR_BY_FOUR">4x4 Expedition</option>
                      <option value="MINIBUS">Group Minibus</option>
                      <option value="AIRPORT_SHUTTLE">Airport Shuttle</option>
                      <option value="SUV">Executive SUV</option>
                    </select>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Content Body */}
        <Container>
          <div className="py-10 sm:py-12">
            {loading ? (
              <div className="flex h-64 flex-col items-center justify-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-teal-700" />
                <p className="text-sm font-medium text-slate-500">
                  Loading hotels and transport partners...
                </p>
              </div>
            ) : error ? (
              <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
                <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
                <h2 className="mt-3 text-lg font-bold text-slate-900">
                  Unable to load listings
                </h2>
                <p className="mt-2 text-sm text-slate-600">{error}</p>
                <Button onClick={loadListings} className="mt-5 inline-flex items-center gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Retry
                </Button>
              </div>
            ) : activeTab === "STAYS" ? (
              filteredStays.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                  <BedDouble className="mx-auto h-12 w-12 text-slate-300" />
                  <h2 className="mt-3 text-lg font-bold text-slate-800">
                    No matching accommodations found
                  </h2>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearch("");
                      setStayTypeFilter("all");
                    }}
                    className="mt-4"
                  >
                    Reset Filters
                  </Button>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredStays.map((stay) => (
                    <article
                      key={stay.id}
                      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                          {stay.imageUrl && (
                            <img
                              src={stay.imageUrl}
                              alt={stay.name}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              loading="lazy"
                            />
                          )}
                          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                            {STAY_TYPE_LABELS[stay.type]}
                          </span>
                          {stay.featured && (
                            <span className="absolute right-3 top-3 rounded-full bg-teal-700 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                              Featured
                            </span>
                          )}
                        </div>

                        <div className="p-5">
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1 font-medium text-teal-700">
                              <MapPin className="h-3.5 w-3.5" />
                              {stay.location} · {stay.region}
                            </span>

                            <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                              <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
                              {stay.rating.toFixed(1)}
                            </span>
                          </div>

                          <h2 className="mt-2 text-lg font-bold text-slate-900">
                            {stay.name}
                          </h2>

                          <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                            {stay.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {stay.amenities.slice(0, 4).map((am) => (
                              <span
                                key={am}
                                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                              >
                                <Check className="h-3 w-3 text-teal-600" />
                                {am}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
                        <div>
                          <span className="text-[11px] text-slate-400">From</span>
                          <p className="text-lg font-bold text-slate-900">
                            {formatPrice(stay.pricePerNightUSD, currency)}
                            <span className="ml-1 text-xs font-normal text-slate-500">
                              / night
                            </span>
                          </p>
                        </div>

                        <Button
                          size="sm"
                          onClick={() => openStayModal(stay)}
                          className="bg-teal-700 hover:bg-teal-800 text-white"
                        >
                          Request Stay
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              )
            ) : filteredTransports.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <Car className="mx-auto h-12 w-12 text-slate-300" />
                <h2 className="mt-3 text-lg font-bold text-slate-800">
                  No matching vehicles found
                </h2>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearch("");
                    setVehicleFilter("all");
                  }}
                  className="mt-4"
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredTransports.map((tr) => (
                  <article
                    key={tr.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        {tr.imageUrl && (
                          <img
                            src={tr.imageUrl}
                            alt={tr.title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                        )}
                        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                          {VEHICLE_TYPE_LABELS[tr.vehicleType]}
                        </span>
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-semibold text-white">
                          <Users className="h-3 w-3" />
                          Up to {tr.capacity} pax
                        </span>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1 font-medium text-teal-700">
                            <MapPin className="h-3.5 w-3.5" />
                            {tr.location}
                          </span>

                          <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                            <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
                            {tr.rating.toFixed(1)}
                          </span>
                        </div>

                        <h2 className="mt-2 text-lg font-bold text-slate-900">
                          {tr.title}
                        </h2>

                        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                          {tr.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {tr.features.slice(0, 4).map((feat) => (
                            <span
                              key={feat}
                              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                            >
                              <Check className="h-3 w-3 text-teal-600" />
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
                      <div>
                        <span className="text-[11px] text-slate-400">
                          {tr.includesDriver ? "Driver Included" : "Vehicle Only"}
                        </span>
                        <p className="text-lg font-bold text-slate-900">
                          {formatPrice(tr.dailyRateUSD, currency)}
                          <span className="ml-1 text-xs font-normal text-slate-500">
                            / day
                          </span>
                        </p>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => openTransportModal(tr)}
                        className="bg-teal-700 hover:bg-teal-800 text-white"
                      >
                        Book Ride
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </Container>

        {/* Inquiry Modal */}
        {activeModalItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hospitality-modal-title"
          >
            <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {selectedStay ? "Accommodation Request" : "Transportation Charter"}
                  </span>
                  <h3
                    id="hospitality-modal-title"
                    className="mt-1 text-xl font-bold text-slate-900"
                  >
                    {selectedStay ? selectedStay.name : selectedTransport?.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {formatPrice(activeRateUSD, currency)} /{" "}
                    {selectedStay ? "night" : "day"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close reservation dialog"
                  className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {inquirySuccess ? (
                <div className="py-6 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">
                    {inquirySuccess.message}
                  </h4>
                  <p className="text-sm text-slate-600">
                    Reference{" "}
                    <span className="font-mono font-semibold text-slate-900">
                      #{inquirySuccess.reference}
                    </span>{" "}
                    recorded. Our partner desk will confirm availability with{" "}
                    <strong>{travelerEmail}</strong> shortly.
                  </p>

                  <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 border border-slate-200/70">
                    Estimated Subtotal:{" "}
                    <strong className="text-slate-900">
                      {formatPrice(inquirySuccess.estimatedTotalUSD, currency)}
                    </strong>
                  </div>

                  <Button onClick={closeModal} className="w-full">
                    Done
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="mt-5 space-y-4">
                  {inquiryError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                      <span>{inquiryError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hosp-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="hosp-name"
                        type="text"
                        required
                        value={travelerName}
                        onChange={(e) => setTravelerName(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hosp-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Email Address *
                      </label>
                      <input
                        id="hosp-email"
                        type="email"
                        required
                        value={travelerEmail}
                        onChange={(e) => setTravelerEmail(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="hosp-date"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {selectedStay ? "Check-In Date *" : "Pickup Date *"}
                      </label>
                      <input
                        id="hosp-date"
                        type="date"
                        required
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hosp-units"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {selectedStay ? "Nights *" : "Days *"}
                      </label>
                      <input
                        id="hosp-units"
                        type="number"
                        min={1}
                        max={60}
                        required
                        value={durationUnits}
                        onChange={(e) =>
                          setDurationUnits(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hosp-guests"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {selectedStay ? "Guests *" : "Passengers *"}
                      </label>
                      <input
                        id="hosp-guests"
                        type="number"
                        min={1}
                        max={30}
                        required
                        value={guests}
                        onChange={(e) =>
                          setGuests(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hosp-notes"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Special Requests / Route Details
                    </label>
                    <textarea
                      id="hosp-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                    />
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-teal-50/70 border border-teal-200/70 px-4 py-3 text-xs">
                    <span className="font-medium text-teal-900">
                      Estimated Total ({durationUnits}{" "}
                      {selectedStay
                        ? durationUnits === 1
                          ? "night"
                          : "nights"
                        : durationUnits === 1
                          ? "day"
                          : "days"}
                      )
                    </span>
                    <div className="text-right">
                      <span className="text-base font-bold text-teal-900">
                        {formatPrice(activeRateUSD * durationUnits, currency)}
                      </span>
                      <span className="block text-[11px] text-teal-700">
                        {currency === "USD"
                          ? `(~ ብር ${convertUSD(activeRateUSD * durationUnits, "ETB").toLocaleString()} ETB)`
                          : `(~ $${(activeRateUSD * durationUnits).toLocaleString()} USD)`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={closeModal}
                      disabled={submitting}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="bg-teal-700 hover:bg-teal-800 text-white flex items-center gap-2"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Request
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </main>
    </MarketingLayout>
  );
}
