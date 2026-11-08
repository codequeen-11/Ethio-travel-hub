import { useEffect, useState } from "react";
import {
  AlertCircle,
  CalendarCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  DollarSign,
  Layers,
  Loader2,
  Mail,
  MapPin,
  RefreshCw,
  Search,
  User as UserIcon,
  Users,
  XCircle,
} from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "#/components/ui/Button";
import {
  getAgencyBookings,
  getAgencyDashboard,
  updateBookingStatus,
  type AgencyBooking,
  type AgencyDashboardResponse,
} from "#/lib/agency";

export const Route = createFileRoute("/agency/dashboard")({
  component: AgencyDashboardPage,
});

function AgencyDashboardPage() {
  const [data, setData] = useState<AgencyDashboardResponse | null>(null);
  const [bookings, setBookings] = useState<AgencyBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<"ALL" | "PENDING" | "CONFIRMED" | "CANCELLED">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionInProgress, setActionInProgress] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const loadData = async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const [dashRes, bookingsRes] = await Promise.all([
        getAgencyDashboard(),
        getAgencyBookings(),
      ]);

      setData(dashRes);
      setBookings(bookingsRes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load agency dashboard data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateStatus = async (bookingId: string, status: "CONFIRMED" | "CANCELLED") => {
    try {
      setActionInProgress(bookingId);
      const updated = await updateBookingStatus(bookingId, status);

      // Update local state smoothly
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: updated.status } : b)),
      );

      // Also refresh dashboard stats in background
      const newDash = await getAgencyDashboard().catch(() => null);
      if (newDash) setData(newDash);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to update booking status");
    } finally {
      setActionInProgress(null);
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Filter bookings by tab and search
  const filteredBookings = bookings.filter((b) => {
    const matchesTab =
      activeTab === "ALL"
        ? true
        : activeTab === "PENDING"
          ? b.status === "PENDING"
          : activeTab === "CONFIRMED"
            ? b.status === "CONFIRMED"
            : b.status === "CANCELLED";

    if (!matchesTab) return false;

    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase();
    return (
      b.bookingReference.toLowerCase().includes(q) ||
      b.traveler.fullName.toLowerCase().includes(q) ||
      b.traveler.email.toLowerCase().includes(q) ||
      b.tour.title.toLowerCase().includes(q) ||
      (b.tour.destination && b.tour.destination.toLowerCase().includes(q))
    );
  });

  // Calculate estimated total revenue from confirmed bookings
  const confirmedRevenue = bookings
    .filter((b) => b.status === "CONFIRMED")
    .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  if (loading) {
    return (
      <div className="flex h-72 flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
        <p className="text-sm font-medium text-slate-500">Loading agency dashboard...</p>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-red-500" />
        <h3 className="mt-2 text-base font-semibold text-red-800">Unable to load dashboard</h3>
        <p className="mt-1 text-sm text-red-600">{error}</p>
        <Button onClick={() => loadData()} className="mt-4">
          Try Again
        </Button>
      </div>
    );
  }

  const stats = data?.stats || {
    totalTours: 0,
    totalBookings: bookings.length,
    pendingBookings: bookings.filter((b) => b.status === "PENDING").length,
    confirmedBookings: bookings.filter((b) => b.status === "CONFIRMED").length,
  };

  return (
    <div className="space-y-8">
      {/* Top Bar with Agency Info and Refresh */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {data?.agency.name || "Agency Overview"}
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            {data?.agency.location || "Addis Ababa, Ethiopia"} • Operating {stats.totalTours} active tour packages
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => loadData(true)}
            disabled={refreshing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh Data
          </Button>

          <Link to="/agency/tours">
            <Button size="sm" className="flex items-center gap-1.5">
              <Compass className="h-4 w-4" />
              Manage Tour Listings
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Tours */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Tours
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Compass className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {stats.totalTours}
            </span>
            <span className="text-xs text-slate-500">packages</span>
          </div>
          <p className="mt-1 text-xs text-teal-700">Published on marketplace</p>
        </div>

        {/* Total Bookings */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Reservations
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <CalendarCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {stats.totalBookings}
            </span>
            <span className="text-xs text-slate-500">travelers booked</span>
          </div>
          <p className="mt-1 text-xs text-blue-700">All-time bookings</p>
        </div>

        {/* Pending Action */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pending Review
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {stats.pendingBookings}
            </span>
            {stats.pendingBookings > 0 && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                Action required
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-amber-700">Awaiting agency confirmation</p>
        </div>

        {/* Confirmed Revenue */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Confirmed Sales
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              ${confirmedRevenue.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500">USD</span>
          </div>
          <p className="mt-1 text-xs text-emerald-700">
            {stats.confirmedBookings} confirmed trips
          </p>
        </div>
      </div>

      {/* Bookings Management Section */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        {/* Header and Controls */}
        <div className="border-b border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Traveler Reservations</h3>
              <p className="text-xs text-slate-500 sm:text-sm">
                Review incoming traveler bookings, confirm seats, and coordinate trip details.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference, traveler, tour..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-100 sm:text-sm"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setActiveTab("ALL")}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === "ALL"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All ({bookings.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("PENDING")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === "PENDING"
                  ? "bg-amber-600 text-white"
                  : "bg-amber-50 text-amber-800 hover:bg-amber-100"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              Pending ({stats.pendingBookings})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("CONFIRMED")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === "CONFIRMED"
                  ? "bg-emerald-700 text-white"
                  : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Confirmed ({stats.confirmedBookings})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("CANCELLED")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === "CANCELLED"
                  ? "bg-red-600 text-white"
                  : "bg-red-50 text-red-800 hover:bg-red-100"
              }`}
            >
              <XCircle className="h-3.5 w-3.5" />
              Cancelled ({bookings.filter((b) => b.status === "CANCELLED").length})
            </button>
          </div>
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="py-16 text-center">
            <CalendarCheck className="mx-auto h-12 w-12 text-slate-300" />
            <h4 className="mt-3 text-base font-semibold text-slate-800">No reservations found</h4>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              {searchQuery
                ? `No bookings match "${searchQuery}" in this view.`
                : activeTab === "PENDING"
                  ? "Great job! All incoming reservations have been reviewed."
                  : "No traveler bookings in this category yet."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredBookings.map((booking) => {
              const isPending = booking.status === "PENDING";
              const isConfirmed = booking.status === "CONFIRMED";
              const isCancelled = booking.status === "CANCELLED";
              const isProcessing = actionInProgress === booking.id;

              return (
                <div
                  key={booking.id}
                  className="p-5 transition hover:bg-slate-50/70 sm:p-6"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    {/* Main Details */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {/* Reference Pill */}
                        <button
                          type="button"
                          onClick={() => handleCopyCode(booking.bookingReference)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 hover:bg-slate-200"
                          title="Click to copy booking reference"
                        >
                          {copiedCode === booking.bookingReference ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span className="text-emerald-700">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-slate-400" />
                              {booking.bookingReference}
                            </>
                          )}
                        </button>

                        {/* Status Badge */}
                        {isConfirmed && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Confirmed
                          </span>
                        )}
                        {isPending && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                            <Clock className="h-3.5 w-3.5" />
                            Awaiting Confirmation
                          </span>
                        )}
                        {isCancelled && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                            <XCircle className="h-3.5 w-3.5" />
                            Cancelled
                          </span>
                        )}

                        <span className="text-xs text-slate-400">
                          Booked on {new Date(booking.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Tour Title */}
                      <h4 className="text-base font-bold text-slate-900 sm:text-lg">
                        {booking.tour.title}
                      </h4>

                      {/* Traveler and Tour Metadata */}
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 sm:text-sm">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-900">
                          <UserIcon className="h-4 w-4 text-teal-600" />
                          {booking.traveler.fullName}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <Mail className="h-4 w-4 text-slate-400" />
                          {booking.traveler.email}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-slate-600">
                          <CalendarDays className="h-4 w-4 text-slate-400" />
                          Travel Date: {new Date(booking.startDate).toLocaleDateString()}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-slate-600">
                          <Users className="h-4 w-4 text-slate-400" />
                          {booking.seats} {booking.seats === 1 ? "Traveler" : "Travelers"}
                        </span>
                      </div>

                      {booking.specialRequests && (
                        <p className="rounded-lg bg-amber-50/70 p-2 text-xs text-amber-800 border border-amber-200/60">
                          <strong>Traveler note:</strong> {booking.specialRequests}
                        </p>
                      )}
                    </div>

                    {/* Price and Actions */}
                    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
                      <div className="text-left lg:text-right">
                        <div className="text-xl font-bold text-slate-900">
                          ${Number(booking.totalPrice).toLocaleString()}{" "}
                          <span className="text-xs font-normal text-slate-500">USD</span>
                        </div>
                        <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                          Payment: {booking.paymentStatus}
                        </span>
                      </div>

                      {/* Agency Action Buttons */}
                      <div className="flex items-center gap-2">
                        {isPending && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleUpdateStatus(booking.id, "CONFIRMED")}
                              disabled={isProcessing}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1"
                            >
                              {isProcessing ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              )}
                              Confirm Booking
                            </Button>

                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                if (confirm("Are you sure you want to decline/cancel this reservation?")) {
                                  handleUpdateStatus(booking.id, "CANCELLED");
                                }
                              }}
                              disabled={isProcessing}
                              className="text-red-700 hover:bg-red-50 hover:border-red-300"
                            >
                              Decline
                            </Button>
                          </>
                        )}

                        {isConfirmed && (
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm("Cancel this confirmed booking? The traveler will be notified.")) {
                                handleUpdateStatus(booking.id, "CANCELLED");
                              }
                            }}
                            disabled={isProcessing}
                            className="text-xs text-slate-400 hover:text-red-600 underline font-medium"
                          >
                            Cancel Reservation
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

