import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Award,
  CalendarDays,
  CheckCircle2,
  Compass,
  Globe,
  Languages,
  Loader2,
  MapPin,
  MessageSquare,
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
  getGuides,
  submitGuideInquiry,
  type LocalGuide,
} from "#/lib/guides";

export const Route = createFileRoute("/guides")({
  component: GuidesPage,
});

const REGIONS = [
  "all",
  "Simien Mountains",
  "Lalibela",
  "Danakil Depression",
  "Bale Mountains",
  "Addis Ababa",
  "Omo Valley",
];

const LANGUAGES = [
  "all",
  "English",
  "Amharic",
  "Afaan Oromo",
  "Tigrinya",
  "French",
  "German",
  "Italian",
  "Spanish",
  "Afar",
];

function GuidesPage() {
  const [currency] = useCurrency();
  const [guides, setGuides] = useState<LocalGuide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState("all");

  // Inquiry Modal state
  const [activeGuide, setActiveGuide] = useState<LocalGuide | null>(null);
  const [travelerName, setTravelerName] = useState("");
  const [travelerEmail, setTravelerEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState(() => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 14);
    return nextWeek.toISOString().split("T")[0];
  });
  const [days, setDays] = useState(3);
  const [groupSize, setGroupSize] = useState(2);
  const [message, setMessage] = useState("");
  const [submittingInquiry, setSubmittingInquiry] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState<{
    message: string;
    reference: string;
    estimatedTotalUSD: number;
  } | null>(null);

  const loadGuides = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getGuides();
      setGuides(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load local guide directory",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGuides();
    const user = getStoredUser();
    if (user) {
      setTravelerName(user.fullName);
      setTravelerEmail(user.email);
    }
  }, []);

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) => {
      if (
        selectedRegion !== "all" &&
        !guide.region.toLowerCase().includes(selectedRegion.toLowerCase())
      ) {
        return false;
      }

      if (
        selectedLanguage !== "all" &&
        !guide.languages.some(
          (lang) => lang.toLowerCase() === selectedLanguage.toLowerCase(),
        )
      ) {
        return false;
      }

      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        guide.fullName.toLowerCase().includes(q) ||
        guide.region.toLowerCase().includes(q) ||
        guide.bio.toLowerCase().includes(q) ||
        guide.specialties.some((s) => s.toLowerCase().includes(q)) ||
        guide.languages.some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [guides, search, selectedRegion, selectedLanguage]);

  const openInquiryModal = (guide: LocalGuide) => {
    setActiveGuide(guide);
    setInquiryError(null);
    setInquirySuccess(null);
    setDays(3);
    setGroupSize(2);
    setMessage(
      `Hello ${guide.fullName.split(" ")[0]}, I am planning a trip to ${guide.region} and would love to inquire about hiring you as our local guide.`,
    );
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeGuide) return;

    if (!travelerName.trim() || !travelerEmail.trim() || !preferredDate || !message.trim()) {
      setInquiryError("Please fill in your name, email, preferred date, and message.");
      return;
    }

    try {
      setSubmittingInquiry(true);
      setInquiryError(null);

      const res = await submitGuideInquiry(activeGuide.id, {
        travelerName: travelerName.trim(),
        travelerEmail: travelerEmail.trim(),
        preferredDate: new Date(preferredDate).toISOString(),
        days: Number(days),
        groupSize: Number(groupSize),
        message: message.trim(),
      });

      setInquirySuccess({
        message: res.message,
        reference: res.inquiry.id.slice(0, 8).toUpperCase(),
        estimatedTotalUSD: res.inquiry.estimatedTotalUSD,
      });
    } catch (err) {
      setInquiryError(
        err instanceof Error ? err.message : "Failed to send inquiry to guide.",
      );
    } finally {
      setSubmittingInquiry(false);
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
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Certified Ethiopian Local Guides
                </div>

                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Explore Ethiopia with Trusted Local Experts
                </h1>

                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  Connect directly with Ministry-licensed mountain leaders, cultural historians, ornithologists, and multilingual guides across Ethiopia&apos;s iconic regions.
                </p>
              </div>

              {/* Search & Filter Controls */}
              <div className="mt-8 space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by guide name, specialty (e.g. wildlife, churches, coffee), or region..."
                      aria-label="Search local guides"
                      className="min-h-11 w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>

                  <div className="flex items-center gap-2 sm:w-56">
                    <Languages className="h-4 w-4 shrink-0 text-slate-500" />
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      aria-label="Filter by language"
                      className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    >
                      <option value="all">All Languages</option>
                      {LANGUAGES.filter((l) => l !== "all").map((lang) => (
                        <option key={lang} value={lang}>
                          Speaks {lang}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Region Pills */}
                <div className="flex flex-wrap gap-2">
                  {REGIONS.map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setSelectedRegion(region)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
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
            </div>
          </Container>
        </section>

        {/* Directory Body */}
        <Container>
          <div className="py-10 sm:py-12">
            {loading ? (
              <div className="flex h-64 flex-col items-center justify-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-teal-700" />
                <p className="text-sm font-medium text-slate-500">
                  Loading certified local guides...
                </p>
              </div>
            ) : error ? (
              <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
                <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
                <h2 className="mt-3 text-lg font-bold text-slate-900">
                  Could not load guide directory
                </h2>
                <p className="mt-2 text-sm text-slate-600">{error}</p>
                <Button onClick={loadGuides} className="mt-5 inline-flex items-center gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Try Again
                </Button>
              </div>
            ) : filteredGuides.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <Compass className="mx-auto h-12 w-12 text-slate-300" />
                <h2 className="mt-3 text-lg font-bold text-slate-800">
                  No matching local guides found
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Try clearing your search or selecting a different region or language.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearch("");
                    setSelectedRegion("all");
                    setSelectedLanguage("all");
                  }}
                  className="mt-5"
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-6 flex items-center justify-between text-sm text-slate-500">
                  <p>
                    Showing <strong className="text-slate-900">{filteredGuides.length}</strong>{" "}
                    verified Ethiopian {filteredGuides.length === 1 ? "guide" : "guides"}
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredGuides.map((guide) => (
                    <article
                      key={guide.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div>
                        {/* Header: Avatar + Identity */}
                        <div className="flex items-start gap-4">
                          {guide.avatarUrl ? (
                            <img
                              src={guide.avatarUrl}
                              alt={guide.fullName}
                              className="h-16 w-16 shrink-0 rounded-2xl object-cover border border-slate-200"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-lg font-bold text-teal-800">
                              {guide.fullName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .slice(0, 2)}
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <h2 className="truncate text-lg font-bold text-slate-900">
                                {guide.fullName}
                              </h2>
                              {guide.verified && (
                                <ShieldCheck
                                  className="h-4 w-4 shrink-0 text-teal-600"
                                  aria-label="Verified Ministry License"
                                />
                              )}
                            </div>

                            <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-teal-700">
                              <MapPin className="h-3.5 w-3.5 shrink-0" />
                              {guide.region}
                            </p>

                            <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-500">
                              <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                                <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
                                {guide.rating.toFixed(1)}
                                <span className="font-normal text-slate-400">
                                  ({guide.reviewCount})
                                </span>
                              </span>

                              <span className="inline-flex items-center gap-1">
                                <Award className="h-3.5 w-3.5 text-slate-400" />
                                {guide.yearsExperience} yrs exp.
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Bio */}
                        <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                          {guide.bio}
                        </p>

                        {/* Languages */}
                        <div className="mt-4">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Languages Spoken
                          </span>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {guide.languages.map((lang) => (
                              <span
                                key={lang}
                                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                              >
                                <Globe className="h-3 w-3 text-teal-600" />
                                {lang}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Specialties */}
                        <div className="mt-4">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Specialties
                          </span>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {guide.specialties.map((spec) => (
                              <span
                                key={spec}
                                className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800 border border-teal-100"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Footer: Daily Rate & CTA */}
                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <div>
                          <span className="text-[11px] text-slate-400">Guide Daily Rate</span>
                          <p className="text-lg font-bold text-slate-900">
                            {formatPrice(guide.dailyRateUSD, currency)}
                            <span className="ml-1 text-xs font-normal text-slate-500">
                              / day
                            </span>
                          </p>
                        </div>

                        <Button
                          size="sm"
                          onClick={() => openInquiryModal(guide)}
                          className="inline-flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          Request Guide
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        </Container>

        {/* Guide Inquiry Modal */}
        {activeGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-inquiry-title"
          >
            <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Direct Local Guide Inquiry
                  </span>
                  <h3 id="guide-inquiry-title" className="mt-1 text-xl font-bold text-slate-900">
                    Book {activeGuide.fullName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activeGuide.region} · {formatPrice(activeGuide.dailyRateUSD, currency)} / day
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  aria-label="Close inquiry modal"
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
                    Reference <span className="font-mono font-semibold text-slate-900">#{inquirySuccess.reference}</span> has been logged. {activeGuide.fullName.split(" ")[0]} will respond to <strong>{travelerEmail}</strong> shortly to confirm availability.
                  </p>

                  <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 border border-slate-200/70">
                    Estimated Guide Fee ({days} {days === 1 ? "day" : "days"}):{" "}
                    <strong className="text-slate-900">
                      {formatPrice(inquirySuccess.estimatedTotalUSD, currency)}
                    </strong>
                  </div>

                  <Button onClick={() => setActiveGuide(null)} className="w-full">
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
                        htmlFor="guide-traveler-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Your Full Name *
                      </label>
                      <input
                        id="guide-traveler-name"
                        type="text"
                        required
                        value={travelerName}
                        onChange={(e) => setTravelerName(e.target.value)}
                        placeholder="Abebe Bikila"
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guide-traveler-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Email Address *
                      </label>
                      <input
                        id="guide-traveler-email"
                        type="email"
                        required
                        value={travelerEmail}
                        onChange={(e) => setTravelerEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="guide-preferred-date"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Start Date *
                      </label>
                      <div className="relative mt-1">
                        <input
                          id="guide-preferred-date"
                          type="date"
                          required
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="guide-days"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Days Needed *
                      </label>
                      <input
                        id="guide-days"
                        type="number"
                        min={1}
                        max={30}
                        required
                        value={days}
                        onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guide-group-size"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Travelers *
                      </label>
                      <input
                        id="guide-group-size"
                        type="number"
                        min={1}
                        max={30}
                        required
                        value={groupSize}
                        onChange={(e) => setGroupSize(Math.max(1, Number(e.target.value) || 1))}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="guide-message"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Trip Plan & Questions *
                    </label>
                    <textarea
                      id="guide-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>

                  {/* Estimated Cost Preview */}
                  <div className="flex items-center justify-between rounded-xl bg-teal-50/70 border border-teal-200/70 px-4 py-3 text-xs">
                    <span className="font-medium text-teal-900">
                      Estimated Guide Fee ({days} {days === 1 ? "day" : "days"})
                    </span>
                    <div className="text-right">
                      <span className="text-base font-bold text-teal-900">
                        {formatPrice(activeGuide.dailyRateUSD * days, currency)}
                      </span>
                      <span className="block text-[11px] text-teal-700">
                        {currency === "USD"
                          ? `(~ ብር ${convertUSD(activeGuide.dailyRateUSD * days, "ETB").toLocaleString()} ETB)`
                          : `(~ $${(activeGuide.dailyRateUSD * days).toLocaleString()} USD)`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setActiveGuide(null)}
                      disabled={submittingInquiry}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={submittingInquiry}
                      className="bg-teal-700 hover:bg-teal-800 text-white flex items-center gap-2"
                    >
                      {submittingInquiry ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Inquiry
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
