import { useEffect, useState } from "react";
import {
  Building2,
  CalendarCheck,
  Compass,
  ExternalLink,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import {
  createFileRoute,
  Link,
  Outlet,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";

import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { MarketingLayout } from "#/layouts/MarketingLayout";
import { clearAuthSession, getStoredToken, getStoredUser, login, type User } from "#/lib/auth";

export const Route = createFileRoute("/agency")({
  component: AgencyLayout,
});

function AgencyLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingInDemo, setLoggingInDemo] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = getStoredUser();
    const token = getStoredToken();
    if (storedUser && token) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    clearAuthSession();
    setUser(null);
    navigate({ to: "/login" });
  };

  const handleQuickDemoLogin = async () => {
    try {
      setLoggingInDemo(true);
      setError(null);
      const res = await login("demo@ethiotravel.com", "AgencyPassword123!");
      setUser(res.user);
      navigate({ to: "/agency/dashboard" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sign in as Demo Agency");
    } finally {
      setLoggingInDemo(false);
    }
  };

  const isAgency = user?.role === "AGENCY";

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-24 pb-16">
        <Container>
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
            </div>
          ) : !user ? (
            // Not authenticated screen
            <div className="mx-auto max-w-lg py-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-800 shadow-inner">
                <Building2 className="h-8 w-8" />
              </div>
              <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Agency Partner Portal
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Manage your Ethiopian travel packages, confirm customer bookings, and reach international travelers worldwide.
              </p>

              {error && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-left">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
                  <ShieldCheck className="h-4 w-4" />
                  Licensed Tour Operator Access
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Are you an agency partner? Sign in with your registered agency credentials to access your dashboard.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Button
                    onClick={handleQuickDemoLogin}
                    disabled={loggingInDemo}
                    className="w-full justify-center"
                  >
                    {loggingInDemo ? "Signing in..." : "⚡ Sign in with Demo Agency"}
                  </Button>

                  <Link to="/login" search={{ returnTo: "/agency/dashboard" }}>
                    <Button variant="outline" className="w-full justify-center">
                      Sign in with another account
                    </Button>
                  </Link>

                  <div className="rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs text-slate-600 space-y-1">
                    <p className="font-semibold text-slate-700">Demo Agency Credentials:</p>
                    <p>Email: <code className="bg-slate-200/70 px-1 py-0.5 rounded">demo@ethiotravel.com</code></p>
                    <p>Password: <code className="bg-slate-200/70 px-1 py-0.5 rounded">AgencyPassword123!</code></p>
                  </div>
                </div>
              </div>
            </div>
          ) : !isAgency ? (
            // Logged in as TRAVELER instead of AGENCY
            <div className="mx-auto max-w-lg py-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 shadow-inner">
                <Lock className="h-8 w-8" />
              </div>
              <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                Agency Account Required
              </h1>
              <p className="mt-3 text-sm text-slate-600">
                You are currently signed in as <strong>{user.fullName}</strong> with a <em>Traveler</em> account. The Agency Portal is dedicated to registered tour operators.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <Button
                  onClick={handleQuickDemoLogin}
                  disabled={loggingInDemo}
                  className="w-full justify-center"
                >
                  {loggingInDemo ? "Switching..." : "⚡ Switch to Demo Agency Account"}
                </Button>

                <Link to="/my-bookings">
                  <Button variant="outline" className="w-full justify-center">
                    Go to My Traveler Bookings
                  </Button>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 text-xs text-slate-500 hover:text-slate-800"
                >
                  Sign out completely
                </button>
              </div>
            </div>
          ) : (
            // Authenticated Agency View
            <div>
              {/* Agency Header Banner */}
              <div className="mb-8 rounded-3xl border border-teal-900/10 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-6 text-white shadow-lg sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/20 px-2.5 py-0.5 text-xs font-semibold text-teal-200 border border-teal-400/30">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Licensed Partner
                      </span>
                      <span className="text-xs text-teal-200/80">
                        Ethiopian Ministry of Tourism & Culture
                      </span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      Agency Partner Hub
                    </h1>
                    <p className="text-sm text-teal-100/90">
                      Welcome back, <span className="font-semibold text-white">{user.fullName}</span>. Manage your published itineraries, track traveler bookings, and update reservation statuses.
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

                {/* Navigation Tabs */}
                <div className="mt-8 flex items-center gap-2 border-t border-white/10 pt-4">
                  <Link
                    to="/agency/dashboard"
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      location.pathname.includes("/agency/dashboard")
                        ? "bg-white text-teal-900 shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard & Bookings
                  </Link>

                  <Link
                    to="/agency/tours"
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      location.pathname.includes("/agency/tours")
                        ? "bg-white text-teal-900 shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Compass className="h-4 w-4" />
                    My Tours Listings
                  </Link>
                </div>
              </div>

              {/* Outlet for Child Views */}
              <Outlet />
            </div>
          )}
        </Container>
      </main>
    </MarketingLayout>
  );
}

