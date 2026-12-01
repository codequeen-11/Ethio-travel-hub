import { useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  DollarSign,
  ExternalLink,
  Layers,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import {
  createFileRoute,
  Link,
  useNavigate,
} from "@tanstack/react-router";

import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { MarketingLayout } from "#/layouts/MarketingLayout";
import { clearAuthSession, getStoredToken, getStoredUser, login, type User } from "#/lib/auth";
import {
  deleteAdminTour,
  getAdminAgencies,
  getAdminStats,
  getAdminTours,
  getAdminUsers,
  toggleTourFeature,
  updateUserStatus,
  type AdminAgencyItem,
  type AdminStatsResponse,
  type AdminTourItem,
  type AdminUserItem,
} from "#/lib/admin";
import { convertUSD, useCurrency, USD_TO_ETB_RATE } from "#/lib/currency";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const [currency] = useCurrency();
  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [loggingInDemo, setLoggingInDemo] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Active View Tab: OVERVIEW | AGENCIES | TOURS | USERS
  const [activeTab, setActiveTab] = useState<"OVERVIEW" | "AGENCIES" | "TOURS" | "USERS">("OVERVIEW");

  // Admin Data States
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [agencies, setAgencies] = useState<AdminAgencyItem[]>([]);
  const [tours, setTours] = useState<AdminTourItem[]>([]);
  const [users, setUsers] = useState<AdminUserItem[]>([]);

  const [loadingData, setLoadingData] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  // Filter & Search states
  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState<"ALL" | "TRAVELER" | "AGENCY" | "ADMIN">("ALL");
  const [tourSearch, setTourSearch] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [actionInProgress, setActionInProgress] = useState<string | null>(null);

  useEffect(() => {
    const stored = getStoredUser();
    const token = getStoredToken();
    if (stored && token) {
      setUser(stored);
      if (stored.role === "ADMIN") {
        loadAllAdminData();
      }
    }
    setLoadingUser(false);
  }, []);

  const loadAllAdminData = async (isManual = false) => {
    try {
      if (isManual) setRefreshing(true);
      else setLoadingData(true);
      setDataError(null);

      const [statsRes, agenciesRes, toursRes, usersRes] = await Promise.all([
        getAdminStats(),
        getAdminAgencies(),
        getAdminTours(),
        getAdminUsers(),
      ]);

      setStats(statsRes);
      setAgencies(agenciesRes);
      setTours(toursRes);
      setUsers(usersRes);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : "Failed to load admin data");
    } finally {
      setLoadingData(false);
      setRefreshing(false);
    }
  };

  const handleDemoAdminLogin = async () => {
    try {
      setLoggingInDemo(true);
      setAuthError(null);
      const res = await login("admin@ethiotravel.com", "AdminPassword123!");
      setUser(res.user);
      await loadAllAdminData();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Failed to sign in as Demo Admin");
    } finally {
      setLoggingInDemo(false);
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    setUser(null);
    navigate({ to: "/login" });
  };

  const handleToggleUserStatus = async (userId: string, currentStatus: "ACTIVE" | "SUSPENDED") => {
    const newStatus = currentStatus === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
    try {
      setActionInProgress(userId);
      await updateUserStatus(userId, newStatus);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, status: newStatus } : u)),
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to update user status");
    } finally {
      setActionInProgress(null);
    }
  };

  const handleToggleTourFeature = async (tourId: string) => {
    try {
      setActionInProgress(tourId);
      const res = await toggleTourFeature(tourId);
      setTours((prev) =>
        prev.map((t) => (t.id === tourId ? { ...t, featured: res.featured } : t)),
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to toggle featured tour");
    } finally {
      setActionInProgress(null);
    }
  };

  const handleDeleteTour = async (tourId: string, title: string) => {
    if (!confirm(`Are you sure you want to remove the tour "${title}" as an administrator?`)) {
      return;
    }
    try {
      setActionInProgress(tourId);
      await deleteAdminTour(tourId);
      setTours((prev) => prev.filter((t) => t.id !== tourId));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete tour");
    } finally {
      setActionInProgress(null);
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const isAdmin = user?.role === "ADMIN";

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    if (userRoleFilter !== "ALL" && u.role !== userRoleFilter) return false;
    if (!userSearch.trim()) return true;
    const q = userSearch.toLowerCase();
    return u.fullName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  // Filtered Tours
  const filteredTours = tours.filter((t) => {
    if (!tourSearch.trim()) return true;
    const q = tourSearch.toLowerCase();
    return (
      t.title.toLowerCase().includes(q) ||
      t.destination.toLowerCase().includes(q) ||
      t.agency.name.toLowerCase().includes(q)
    );
  });

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-24 pb-16">
        <Container>
          {loadingUser ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-purple-700" />
            </div>
          ) : !user || !isAdmin ? (
            /* Admin Auth Screen */
            <div className="mx-auto max-w-lg py-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-800 shadow-inner">
                <ShieldCheck className="h-8 w-8" />
              </div>

              <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Platform Administration
              </h1>

              <p className="mt-2 text-sm text-slate-600">
                EthioTravel Hub platform operator & tourism oversight control room.
              </p>

              {authError && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {authError}
                </div>
              )}

              {user && !isAdmin && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  You are signed in as <strong>{user.fullName}</strong> ({user.role}). Administrator credentials are required.
                </div>
              )}

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-left space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-800">
                  <ShieldAlert className="h-4 w-4" />
                  Super-Admin Access Required
                </div>

                <p className="text-xs text-slate-500">
                  Access platform-wide revenue analytics, agency license verification, tour package moderation, and user management.
                </p>

                <div className="flex flex-col gap-3 pt-2">
                  <Button
                    onClick={handleDemoAdminLogin}
                    disabled={loggingInDemo}
                    className="w-full justify-center bg-purple-900 hover:bg-purple-950 text-white"
                  >
                    {loggingInDemo ? "Signing in..." : "⚡ Sign in with Demo Admin"}
                  </Button>

                  <Link to="/login" search={{ returnTo: "/admin" }}>
                    <Button variant="outline" className="w-full justify-center">
                      Sign in with other credentials
                    </Button>
                  </Link>

                  <div className="rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs text-slate-600 space-y-1">
                    <p className="font-semibold text-slate-700">Demo Admin Account:</p>
                    <p>Email: <code className="bg-slate-200/70 px-1 py-0.5 rounded font-mono">admin@ethiotravel.com</code></p>
                    <p>Password: <code className="bg-slate-200/70 px-1 py-0.5 rounded font-mono">AdminPassword123!</code></p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Authenticated Admin Dashboard */
            <div className="space-y-8">
              {/* Top Banner */}
              <div className="rounded-3xl border border-purple-950/20 bg-gradient-to-br from-purple-950 via-slate-900 to-teal-950 p-6 text-white shadow-xl sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/20 px-2.5 py-0.5 text-xs font-semibold text-purple-200 border border-purple-400/30">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        System Administrator
                      </span>
                      <span className="text-xs text-purple-200/70">
                        Ministry of Tourism Platform Console
                      </span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      Platform Administration Control Room
                    </h1>

                    <p className="text-sm text-purple-100/90">
                      Welcome, <span className="font-semibold text-white">{user.fullName}</span>. Oversee platform volume, verify registered agencies, and curate featured Ethiopian itineraries.
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      to="/tours"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 border border-white/15"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Marketplace
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-red-500/30 border border-white/15"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign out
                    </button>
                  </div>
                </div>

                {/* Sub-Navigation Tabs */}
                <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab("OVERVIEW")}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                      activeTab === "OVERVIEW"
                        ? "bg-white text-purple-950 shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Overview & KPIs
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("AGENCIES")}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                      activeTab === "AGENCIES"
                        ? "bg-white text-purple-950 shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Building2 className="h-4 w-4" />
                    Agencies Directory ({agencies.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("TOURS")}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                      activeTab === "TOURS"
                        ? "bg-white text-purple-950 shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Compass className="h-4 w-4" />
                    Tours Moderation ({tours.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("USERS")}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                      activeTab === "USERS"
                        ? "bg-white text-purple-950 shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    User Accounts ({users.length})
                  </button>
                </div>
              </div>

              {/* Data Loading / Error states */}
              {loadingData && !stats ? (
                <div className="flex h-64 flex-col items-center justify-center gap-3">
                  <Loader2 className="h-8 w-8 animate-spin text-purple-800" />
                  <p className="text-sm text-slate-500">Loading platform data...</p>
                </div>
              ) : dataError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                  <AlertCircle className="mx-auto h-8 w-8 text-red-500" />
                  <h3 className="mt-2 text-base font-semibold text-red-800">
                    Error loading admin records
                  </h3>
                  <p className="mt-1 text-sm text-red-600">{dataError}</p>
                  <Button onClick={() => loadAllAdminData()} className="mt-4">
                    Retry
                  </Button>
                </div>
              ) : (
                <div>
                  {/* TAB 1: OVERVIEW & KPIS */}
                  {activeTab === "OVERVIEW" && stats && (
                    <div className="space-y-8">
                      {/* Top Action Row */}
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            Platform Analytics Summary
                          </h2>
                          <p className="text-xs text-slate-500">
                            Real-time platform metrics across Ethiopia.
                          </p>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => loadAllAdminData(true)}
                          disabled={refreshing}
                          className="flex items-center gap-2 text-xs"
                        >
                          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                          Refresh Live Data
                        </Button>
                      </div>

                      {/* 4 Core KPI Cards */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {/* Gross Volume */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                              Gross Volume
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                              <DollarSign className="h-5 w-5" />
                            </div>
                          </div>
                          <div className="mt-3">
                            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                              ${stats.kpis.totalRevenueUSD.toLocaleString()}
                            </span>
                            <span className="ml-1 text-xs text-slate-500">USD</span>
                          </div>
                          <p className="mt-1 text-xs text-emerald-700 font-medium">
                            ~ ብር {convertUSD(stats.kpis.totalRevenueUSD, "ETB").toLocaleString()} ETB
                          </p>
                        </div>

                        {/* Total Bookings */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                              Total Bookings
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                              <CalendarCheck className="h-5 w-5" />
                            </div>
                          </div>
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                              {stats.kpis.totalBookings}
                            </span>
                            <span className="text-xs text-slate-500">reservations</span>
                          </div>
                          <p className="mt-1 text-xs text-blue-700">
                            {stats.kpis.confirmedBookings} confirmed · {stats.kpis.pendingBookings} pending
                          </p>
                        </div>

                        {/* Active Tours */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                              Active Tours
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                              <Compass className="h-5 w-5" />
                            </div>
                          </div>
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                              {stats.kpis.totalTours}
                            </span>
                            <span className="text-xs text-slate-500">packages</span>
                          </div>
                          <p className="mt-1 text-xs text-teal-700">Published itineraries</p>
                        </div>

                        {/* Registered Agencies */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                              Licensed Agencies
                            </span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                              <Building2 className="h-5 w-5" />
                            </div>
                          </div>
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                              {stats.kpis.totalAgencies}
                            </span>
                            <span className="text-xs text-slate-500">partners</span>
                          </div>
                          <p className="mt-1 text-xs text-purple-700">Tour operators in Ethiopia</p>
                        </div>
                      </div>

                      {/* Recent System Bookings */}
                      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                        <div className="border-b border-slate-100 p-5 sm:p-6 flex items-center justify-between">
                          <div>
                            <h3 className="text-base font-bold text-slate-900">
                              Recent Platform Reservations
                            </h3>
                            <p className="text-xs text-slate-500">
                              Latest travel bookings placed across the marketplace.
                            </p>
                          </div>
                        </div>

                        {stats.recentBookings.length === 0 ? (
                          <div className="p-8 text-center text-xs text-slate-500">
                            No bookings on the platform yet.
                          </div>
                        ) : (
                          <div className="divide-y divide-slate-100">
                            {stats.recentBookings.map((b) => (
                              <div
                                key={b.id}
                                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 transition"
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                                      {b.bookingNumber}
                                    </span>
                                    <span
                                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                        b.status === "CONFIRMED"
                                          ? "bg-emerald-100 text-emerald-800"
                                          : b.status === "PENDING"
                                            ? "bg-amber-100 text-amber-800"
                                            : "bg-red-100 text-red-800"
                                      }`}
                                    >
                                      {b.status}
                                    </span>
                                    <span className="text-[11px] text-slate-400">
                                      Payment: {b.paymentStatus}
                                    </span>
                                  </div>

                                  <h4 className="text-sm font-bold text-slate-900">{b.tour.title}</h4>
                                  <p className="text-xs text-slate-500">
                                    Traveler: <strong>{b.traveler.fullName}</strong> ({b.traveler.email}) · {b.travelers} seats
                                  </p>
                                </div>

                                <div className="text-left sm:text-right">
                                  <div className="text-base font-bold text-slate-900">
                                    ${Number(b.totalAmount).toLocaleString()} USD
                                  </div>
                                  <span className="text-[11px] text-slate-400">
                                    {new Date(b.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: AGENCIES DIRECTORY */}
                  {activeTab === "AGENCIES" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            Registered Ethiopian Travel Agencies
                          </h2>
                          <p className="text-xs text-slate-500">
                            Manage tour operator profiles, licenses, and catalog volume.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {agencies.map((agency) => (
                          <div
                            key={agency.id}
                            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-800 font-bold">
                                  <Building2 className="h-5 w-5" />
                                </div>
                                <div>
                                  <h3 className="text-base font-bold text-slate-900">
                                    {agency.name}
                                  </h3>
                                  <p className="text-xs text-slate-500 flex items-center gap-1">
                                    <MapPin className="h-3 w-3 text-teal-600" />
                                    {agency.location || "Ethiopia"}
                                  </p>
                                </div>
                              </div>

                              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 flex items-center gap-1">
                                <CheckCircle2 className="h-3 w-3" />
                                Verified Partner
                              </span>
                            </div>

                            {agency.description && (
                              <p className="text-xs text-slate-600 line-clamp-2">
                                {agency.description}
                              </p>
                            )}

                            {/* Agency Stats */}
                            <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center">
                              <div className="rounded-xl bg-slate-50 p-2">
                                <span className="block text-xs text-slate-400">Tours</span>
                                <span className="text-sm font-bold text-slate-800">
                                  {agency._count.tours}
                                </span>
                              </div>

                              <div className="rounded-xl bg-slate-50 p-2">
                                <span className="block text-xs text-slate-400">Bookings</span>
                                <span className="text-sm font-bold text-slate-800">
                                  {agency.totalBookings}
                                </span>
                              </div>

                              <div className="rounded-xl bg-slate-50 p-2">
                                <span className="block text-xs text-slate-400">Account</span>
                                <span className="text-xs font-bold text-emerald-700">
                                  {agency.owner.status}
                                </span>
                              </div>
                            </div>

                            <div className="border-t border-slate-100 pt-3 text-xs text-slate-500 space-y-1">
                              <p>
                                <strong>Contact Email:</strong> {agency.email || agency.owner.email}
                              </p>
                              {agency.phone && (
                                <p>
                                  <strong>Phone:</strong> {agency.phone}
                                </p>
                              )}
                              <p>
                                <strong>Owner Name:</strong> {agency.owner.fullName}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: TOURS MODERATION */}
                  {activeTab === "TOURS" && (
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            Tour Package Moderation
                          </h2>
                          <p className="text-xs text-slate-500">
                            Curate featured listings and moderate packages across all agencies.
                          </p>
                        </div>

                        <div className="relative w-full sm:w-72">
                          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                          <input
                            type="text"
                            placeholder="Search title, destination, agency..."
                            value={tourSearch}
                            onChange={(e) => setTourSearch(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs outline-none focus:border-purple-700"
                          />
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs text-slate-600">
                            <thead className="bg-slate-50 border-b border-slate-100 text-slate-700 uppercase font-semibold">
                              <tr>
                                <th className="p-4">Tour Title & Destination</th>
                                <th className="p-4">Agency</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Bookings</th>
                                <th className="p-4">Featured</th>
                                <th className="p-4 text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {filteredTours.map((t) => (
                                <tr key={t.id} className="hover:bg-slate-50/70 transition">
                                  <td className="p-4 font-bold text-slate-900">
                                    <div>{t.title}</div>
                                    <span className="text-[11px] font-normal text-slate-400">
                                      {t.destination} · {t.durationDays} days
                                    </span>
                                  </td>
                                  <td className="p-4 font-medium text-slate-800">
                                    {t.agency.name}
                                  </td>
                                  <td className="p-4">
                                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                                      {t.category}
                                    </span>
                                  </td>
                                  <td className="p-4 font-semibold text-slate-900">
                                    ${Number(t.price).toLocaleString()}
                                  </td>
                                  <td className="p-4">
                                    <span className="font-semibold text-slate-900">
                                      {t._count.bookings}
                                    </span>
                                  </td>
                                  <td className="p-4">
                                    <button
                                      type="button"
                                      onClick={() => handleToggleTourFeature(t.id)}
                                      disabled={actionInProgress === t.id}
                                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                                        t.featured
                                          ? "bg-amber-100 text-amber-900 hover:bg-amber-200"
                                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                      }`}
                                    >
                                      <Star
                                        className={`h-3 w-3 ${
                                          t.featured ? "fill-current text-amber-500" : ""
                                        }`}
                                      />
                                      {t.featured ? "Featured" : "Not Featured"}
                                    </button>
                                  </td>
                                  <td className="p-4 text-right space-x-2">
                                    <Link
                                      to="/tours/$tourId"
                                      params={{ tourId: t.slug || t.id }}
                                      className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-900 font-semibold"
                                    >
                                      <ExternalLink className="h-3.5 w-3.5" />
                                      View
                                    </Link>

                                    <button
                                      type="button"
                                      onClick={() => handleDeleteTour(t.id, t.title)}
                                      disabled={actionInProgress === t.id}
                                      className="text-red-500 hover:text-red-700"
                                      title="Remove listing"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: USERS MANAGEMENT & RBAC */}
                  {activeTab === "USERS" && (
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <h2 className="text-xl font-bold tracking-tight text-slate-900">
                            User Accounts & RBAC
                          </h2>
                          <p className="text-xs text-slate-500">
                            Manage user permissions, roles, and account active/suspended statuses.
                          </p>
                        </div>

                        {/* Search and Role Filter */}
                        <div className="flex items-center gap-2">
                          <select
                            value={userRoleFilter}
                            onChange={(e) =>
                              setUserRoleFilter(
                                e.target.value as "ALL" | "TRAVELER" | "AGENCY" | "ADMIN",
                              )
                            }
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold outline-none"
                          >
                            <option value="ALL">All Roles</option>
                            <option value="TRAVELER">Travelers</option>
                            <option value="AGENCY">Agencies</option>
                            <option value="ADMIN">Admins</option>
                          </select>

                          <div className="relative w-48 sm:w-64">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                            <input
                              type="text"
                              placeholder="Search user name or email..."
                              value={userSearch}
                              onChange={(e) => setUserSearch(e.target.value)}
                              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-purple-700"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs text-slate-600">
                            <thead className="bg-slate-50 border-b border-slate-100 text-slate-700 uppercase font-semibold">
                              <tr>
                                <th className="p-4">User</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Bookings</th>
                                <th className="p-4">Joined</th>
                                <th className="p-4 text-right">Account Control</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {filteredUsers.map((u) => {
                                const isSelf = u.id === user.id;
                                return (
                                  <tr key={u.id} className="hover:bg-slate-50/70 transition">
                                    <td className="p-4">
                                      <div className="font-bold text-slate-900">{u.fullName}</div>
                                      <div className="text-[11px] text-slate-400">{u.email}</div>
                                    </td>
                                    <td className="p-4">
                                      <span
                                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                          u.role === "ADMIN"
                                            ? "bg-purple-100 text-purple-900"
                                            : u.role === "AGENCY"
                                              ? "bg-amber-100 text-amber-900"
                                              : "bg-teal-100 text-teal-900"
                                        }`}
                                      >
                                        {u.role}
                                      </span>
                                    </td>
                                    <td className="p-4">
                                      <span
                                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                          u.status === "ACTIVE"
                                            ? "bg-emerald-100 text-emerald-800"
                                            : "bg-red-100 text-red-800"
                                        }`}
                                      >
                                        {u.status === "ACTIVE" ? (
                                          <CheckCircle2 className="h-3 w-3" />
                                        ) : (
                                          <XCircle className="h-3 w-3" />
                                        )}
                                        {u.status}
                                      </span>
                                    </td>
                                    <td className="p-4 font-semibold text-slate-900">
                                      {u._count?.bookings || 0}
                                    </td>
                                    <td className="p-4 text-slate-400">
                                      {new Date(u.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="p-4 text-right">
                                      {!isSelf ? (
                                        <button
                                          type="button"
                                          onClick={() => handleToggleUserStatus(u.id, u.status)}
                                          disabled={actionInProgress === u.id}
                                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                                            u.status === "ACTIVE"
                                              ? "border border-red-200 text-red-700 hover:bg-red-50"
                                              : "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                                          }`}
                                        >
                                          {u.status === "ACTIVE" ? "Suspend" : "Activate"}
                                        </button>
                                      ) : (
                                        <span className="text-[11px] text-slate-400 italic">
                                          Current User
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </Container>
      </main>
    </MarketingLayout>
  );
}
