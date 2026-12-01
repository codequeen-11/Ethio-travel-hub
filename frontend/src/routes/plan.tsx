import { useState } from "react";
import {
  AlertCircle,
  BedDouble,
  Calendar,
  Check,
  Clock,
  Coffee,
  Compass,
  Copy,
  ExternalLink,
  Landmark,
  Lightbulb,
  Loader2,
  MapPin,
  Mountain,
  Printer,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Sunset,
  Trees,
  Users,
  Utensils,
  Wallet,
} from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { convertUSD, formatPrice, useCurrency } from "#/lib/currency";
import {
  generateItinerary,
  type BudgetLevel,
  type GeneratedItinerary,
  type GroupType,
  type RegionPreference,
  type TravelStyle,
} from "#/lib/planner";

export const Route = createFileRoute("/plan")({
  component: PlanTripPage,
});

const STYLE_OPTIONS: Array<{
  id: TravelStyle;
  label: string;
  desc: string;
  icon: typeof Compass;
}> = [
  {
    id: "mixed",
    label: "Grand Explorer",
    desc: "Balanced mix of heritage, mountains & culture",
    icon: Compass,
  },
  {
    id: "culture",
    label: "Culture & History",
    desc: "Lalibela churches, Gondar castles & Omo tribes",
    icon: Landmark,
  },
  {
    id: "adventure",
    label: "Highland & Rift",
    desc: "Simien trekking & Danakil volcano expeditions",
    icon: Mountain,
  },
  {
    id: "wildlife",
    label: "Wildlife & Nature",
    desc: "Ethiopian wolves, Bale forest & birding",
    icon: Trees,
  },
  {
    id: "culinary",
    label: "Coffee & Culinary",
    desc: "Coffee origins, spice markets & regional cuisine",
    icon: Coffee,
  },
];

const BUDGET_OPTIONS: Array<{
  id: BudgetLevel;
  label: string;
  dailyUSD: number;
  desc: string;
}> = [
  {
    id: "budget",
    label: "Explorer / Budget",
    dailyUSD: 95,
    desc: "Guesthouses, shared 4x4s & local eateries",
  },
  {
    id: "standard",
    label: "Comfort / Standard",
    dailyUSD: 185,
    desc: "Boutique hotels, domestic flights & private guides",
  },
  {
    id: "luxury",
    label: "Signature Eco-Lodge",
    dailyUSD: 360,
    desc: "Premier eco-lodges, private 4x4s & curated dining",
  },
];

const GROUP_OPTIONS: Array<{ id: GroupType; label: string }> = [
  { id: "solo", label: "Solo Traveler" },
  { id: "couple", label: "Couple" },
  { id: "family", label: "Family" },
  { id: "friends", label: "Friends Group" },
];

const REGION_OPTIONS: Array<{ id: RegionPreference; label: string }> = [
  { id: "any", label: "Best of Ethiopia (All Regions)" },
  { id: "northern-circuit", label: "Northern Historical Circuit (Lalibela, Gondar, Simien)" },
  { id: "danakil-east", label: "Danakil Depression & Afar Rift" },
  { id: "southern-circuit", label: "Southern Circuit (Bale Mountains & Omo Valley)" },
];

function PlanTripPage() {
  const [currency] = useCurrency();

  const [days, setDays] = useState(5);
  const [travelStyle, setTravelStyle] = useState<TravelStyle>("mixed");
  const [budgetLevel, setBudgetLevel] = useState<BudgetLevel>("standard");
  const [groupType, setGroupType] = useState<GroupType>("couple");
  const [regionPreference, setRegionPreference] = useState<RegionPreference>("any");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<GeneratedItinerary | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const result = await generateItinerary({
        days,
        budgetLevel,
        travelStyle,
        groupType,
        regionPreference,
      });
      setPlan(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate itinerary right now. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyItinerary = () => {
    if (!plan) return;
    const text = [
      plan.title,
      plan.summary,
      `Estimated Budget: ${formatPrice(plan.estimatedTotalUSD, currency)}`,
      "",
      ...plan.itinerary.map(
        (d) =>
          `Day ${d.day}: ${d.title} (${d.baseCity})\n- Morning: ${d.morning}\n- Afternoon: ${d.afternoon}\n- Evening: ${d.evening}\n- Dining: ${d.diningTip}\n- Overnight: ${d.overnight}`,
      ),
    ].join("\n\n");

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20 pb-20">
        {/* Hero */}
        <section className="border-b border-slate-200 bg-white print:hidden">
          <Container>
            <div className="py-12 sm:py-16">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800 border border-teal-200/70">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI-Powered Ethiopian Trip Planner
                </div>

                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Build Your Custom Ethiopia Itinerary in Seconds
                </h1>

                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  Tell us your trip length, travel style, and budget. Our planner creates a realistic day-by-day route matched with bookable Ethiopian tour packages and certified local guides.
                </p>
              </div>
            </div>
          </Container>
        </section>

        <Container>
          <div className="py-10 grid gap-8 lg:grid-cols-[400px_minmax(0,1fr)]">
            {/* Left Configurator Form */}
            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24 print:hidden">
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="planner-days"
                      className="text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Trip Duration
                    </label>
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-800">
                      {days} {days === 1 ? "Day" : "Days"}
                    </span>
                  </div>

                  <input
                    id="planner-days"
                    type="range"
                    min={1}
                    max={14}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="mt-3 w-full accent-teal-700 cursor-pointer"
                  />

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[3, 5, 7, 10, 14].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setDays(preset)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          days === preset
                            ? "bg-teal-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {preset}d
                      </button>
                    ))}
                  </div>
                </div>

                {/* Travel Style */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Travel Style
                  </span>
                  <div className="mt-2 grid gap-2">
                    {STYLE_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const selected = travelStyle === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTravelStyle(opt.id)}
                          className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${
                            selected
                              ? "border-teal-600 bg-teal-50/50 ring-1 ring-teal-200"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <Icon
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              selected ? "text-teal-700" : "text-slate-400"
                            }`}
                          />
                          <div>
                            <div className="text-xs font-bold text-slate-900">
                              {opt.label}
                            </div>
                            <div className="text-[11px] text-slate-500">{opt.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Region Preference */}
                <div>
                  <label
                    htmlFor="planner-region"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                  >
                    Circuit Focus
                  </label>
                  <select
                    id="planner-region"
                    value={regionPreference}
                    onChange={(e) =>
                      setRegionPreference(e.target.value as RegionPreference)
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-medium text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  >
                    {REGION_OPTIONS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget Level */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Comfort & Budget Tier
                  </span>
                  <div className="mt-2 space-y-2">
                    {BUDGET_OPTIONS.map((b) => {
                      const selected = budgetLevel === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBudgetLevel(b.id)}
                          className={`w-full rounded-xl border p-3 text-left transition ${
                            selected
                              ? "border-teal-600 bg-teal-50/50 ring-1 ring-teal-200"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900">
                              {b.label}
                            </span>
                            <span className="text-xs font-semibold text-teal-800">
                              ~{formatPrice(b.dailyUSD, currency)}/day
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-slate-500">{b.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Group Type */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Traveling With
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {GROUP_OPTIONS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGroupType(g.id)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          groupType === g.id
                            ? "border-teal-600 bg-teal-700 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full justify-center bg-teal-700 hover:bg-teal-800 text-white flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Crafting Itinerary...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Generate My Ethiopia Plan
                    </>
                  )}
                </Button>
              </form>
            </aside>

            {/* Right Result Area */}
            <div className="space-y-8">
              {error && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                  <AlertCircle className="mx-auto h-8 w-8 text-red-500" />
                  <h2 className="mt-2 text-base font-bold text-red-900">
                    Could not generate itinerary
                  </h2>
                  <p className="mt-1 text-xs text-red-700">{error}</p>
                  <Button onClick={() => handleGenerate()} size="sm" className="mt-4">
                    Retry
                  </Button>
                </div>
              )}

              {loading && (
                <div className="flex h-80 flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-10 text-center">
                  <Loader2 className="h-10 w-10 animate-spin text-teal-700" />
                  <h2 className="mt-4 text-lg font-bold text-slate-900">
                    Designing your {days}-day Ethiopian journey...
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Matching domestic routes, local culinary highlights, tours, and certified guides.
                  </p>
                </div>
              )}

              {!loading && !plan && !error && (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center sm:p-14">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-slate-900">
                    Ready to Plan Your Ethiopian Adventure?
                  </h2>
                  <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
                    Adjust your trip duration, travel style, and budget on the left, then click{" "}
                    <strong>Generate My Ethiopia Plan</strong> to receive a personalized schedule with cost estimates and verified local guides.
                  </p>
                  <Button
                    onClick={() => handleGenerate()}
                    className="mt-6 inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white"
                  >
                    <Sparkles className="h-4 w-4" />
                    Generate {days}-Day Sample Plan
                  </Button>
                </div>
              )}

              {!loading && plan && (
                <div className="space-y-8">
                  {/* Header Card */}
                  <section className="rounded-3xl border border-teal-900/10 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-6 text-white shadow-lg sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-200 border border-teal-400/30">
                          <Sparkles className="h-3.5 w-3.5" />
                          Personalized {plan.days}-Day Itinerary
                        </span>
                        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                          {plan.title}
                        </h2>
                        <p className="text-sm leading-6 text-teal-100/90">
                          {plan.summary}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 print:hidden">
                        <button
                          type="button"
                          onClick={handleCopyItinerary}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/25 transition"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-300" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/25 transition"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          Print
                        </button>
                      </div>
                    </div>

                    {/* Estimated Cost Grid */}
                    <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-5">
                      <div className="col-span-2 sm:col-span-1 rounded-2xl bg-white/10 p-3.5">
                        <span className="text-[11px] uppercase tracking-wider text-teal-200">
                          Est. Total
                        </span>
                        <div className="mt-1 text-lg font-extrabold text-white">
                          {formatPrice(plan.estimatedTotalUSD, currency)}
                        </div>
                        <div className="text-[10px] text-teal-200/80">
                          {currency === "USD"
                            ? `~ ብር ${convertUSD(plan.estimatedTotalUSD, "ETB").toLocaleString()}`
                            : `~ $${plan.estimatedTotalUSD.toLocaleString()} USD`}
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white/10 p-3.5">
                        <span className="text-[11px] text-teal-200">Stays (40%)</span>
                        <div className="mt-1 text-sm font-bold text-white">
                          {formatPrice(plan.budgetBreakdown.accommodationUSD, currency)}
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white/10 p-3.5">
                        <span className="text-[11px] text-teal-200">Transport (30%)</span>
                        <div className="mt-1 text-sm font-bold text-white">
                          {formatPrice(plan.budgetBreakdown.transportAndFlightsUSD, currency)}
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white/10 p-3.5">
                        <span className="text-[11px] text-teal-200">Guides (18%)</span>
                        <div className="mt-1 text-sm font-bold text-white">
                          {formatPrice(plan.budgetBreakdown.guidesAndPermitsUSD, currency)}
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white/10 p-3.5">
                        <span className="text-[11px] text-teal-200">Dining (12%)</span>
                        <div className="mt-1 text-sm font-bold text-white">
                          {formatPrice(plan.budgetBreakdown.foodAndCoffeeUSD, currency)}
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Day-by-Day Timeline */}
                  <section className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-teal-700" />
                      Day-by-Day Route Schedule
                    </h3>

                    <div className="space-y-4">
                      {plan.itinerary.map((dayItem) => (
                        <article
                          key={dayItem.day}
                          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                            <div className="flex items-center gap-3">
                              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-700 text-xs font-bold text-white">
                                D{dayItem.day}
                              </span>
                              <div>
                                <h4 className="text-base font-bold text-slate-900">
                                  {dayItem.title}
                                </h4>
                                <p className="text-xs font-medium text-teal-700 flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {dayItem.baseCity}
                                </p>
                              </div>
                            </div>

                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                              <BedDouble className="h-3.5 w-3.5 text-slate-400" />
                              {dayItem.overnight}
                            </span>
                          </div>

                          <div className="mt-4 grid gap-3 text-xs sm:text-sm text-slate-600">
                            <div className="flex items-start gap-2.5">
                              <Sun className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                              <div>
                                <strong className="text-slate-900">Morning:</strong>{" "}
                                {dayItem.morning}
                              </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                              <div>
                                <strong className="text-slate-900">Afternoon:</strong>{" "}
                                {dayItem.afternoon}
                              </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                              <Sunset className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                              <div>
                                <strong className="text-slate-900">Evening:</strong>{" "}
                                {dayItem.evening}
                              </div>
                            </div>

                            <div className="mt-1 flex items-start gap-2.5 rounded-xl bg-amber-50/70 border border-amber-200/60 p-3 text-xs text-amber-950">
                              <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                              <div>
                                <strong>Culinary Highlight:</strong> {dayItem.diningTip}
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>

                  {/* Practical Travel Tips */}
                  <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-amber-500" />
                      Essential Ethiopia Travel Tips
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-600">
                      {plan.travelTips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* Matched Bookable Tours from DB */}
                  {plan.recommendedTours.length > 0 && (
                    <section className="space-y-4 print:hidden">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            Matching Bookable Tour Packages
                          </h3>
                          <p className="text-xs text-slate-500">
                            Book ready-made packages from verified Ethiopian travel agencies.
                          </p>
                        </div>

                        <Link
                          to="/tours"
                          className="text-xs font-semibold text-teal-700 hover:underline"
                        >
                          Browse all tours →
                        </Link>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        {plan.recommendedTours.map((tour) => (
                          <Link
                            key={tour.id}
                            to="/tours/$tourId"
                            params={{ tourId: tour.slug || tour.id }}
                            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                              {tour.imageUrl && (
                                <img
                                  src={tour.imageUrl}
                                  alt={tour.title}
                                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                  loading="lazy"
                                />
                              )}
                            </div>
                            <div className="p-4">
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                                {tour.destination} · {tour.durationDays}d
                              </p>
                              <h4 className="mt-1 line-clamp-1 text-sm font-bold text-slate-900 group-hover:text-teal-700">
                                {tour.title}
                              </h4>
                              <div className="mt-2 flex items-center justify-between text-xs">
                                <span className="font-bold text-slate-900">
                                  {formatPrice(tour.price, currency)}
                                </span>
                                <span className="inline-flex items-center gap-1 text-slate-500">
                                  <Star className="h-3 w-3 fill-current text-amber-400" />
                                  {tour.rating.toFixed(1)}
                                </span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Matched Local Guides from DB */}
                  {plan.recommendedGuides.length > 0 && (
                    <section className="space-y-4 print:hidden">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            Recommended Certified Local Guides
                          </h3>
                          <p className="text-xs text-slate-500">
                            Hire a private licensed guide to customize your trip on the ground.
                          </p>
                        </div>

                        <Link
                          to="/guides"
                          className="text-xs font-semibold text-teal-700 hover:underline"
                        >
                          View all guides →
                        </Link>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        {plan.recommendedGuides.map((guide) => (
                          <Link
                            key={guide.id}
                            to="/guides"
                            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-300 hover:shadow-md"
                          >
                            {guide.avatarUrl ? (
                              <img
                                src={guide.avatarUrl}
                                alt={guide.fullName}
                                className="h-12 w-12 shrink-0 rounded-xl object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-sm font-bold text-teal-800">
                                {guide.fullName.slice(0, 2)}
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <h4 className="truncate text-sm font-bold text-slate-900">
                                  {guide.fullName}
                                </h4>
                                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                              </div>
                              <p className="truncate text-xs text-slate-500">
                                {guide.region}
                              </p>
                              <p className="mt-0.5 text-xs font-semibold text-teal-700">
                                {formatPrice(guide.dailyRateUSD, currency)} / day
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              )}
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}
