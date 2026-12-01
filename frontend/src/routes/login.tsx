import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import {
  createFileRoute,
  Link,
  useNavigate,
} from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";
import { login } from "#/lib/auth";

interface LoginSearch {
  returnTo?: string;
}

function LoginPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await login(email, password);

      const destination =
        search.returnTo ||
        (res.user.role === "ADMIN"
          ? "/admin"
          : res.user.role === "AGENCY"
            ? "/agency/dashboard"
            : "/tours");
      navigate({ to: destination });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to sign in. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
  };

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-24">
        <Container>
          <div className="mx-auto max-w-md py-10 sm:py-16">
            <div className="text-center">
              <p className="text-sm font-semibold text-teal-700">
                Welcome back
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Sign in to EthioTravel Hub
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Access your bookings, itinerary details, and travel plans.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {error && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email address
                  </label>

                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="text-sm font-medium text-slate-700"
                    >
                      Password
                    </label>
                  </div>

                  <div className="relative mt-2">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Your password"
                      required
                      className="min-h-12 w-full rounded-xl border border-slate-300 px-4 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {loading ? "Signing in..." : "Sign in"}
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </Button>
              </form>

              {/* Quick Demo Logins for convenience */}
              <div className="mt-6 rounded-xl bg-slate-50 p-4 border border-slate-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Quick Demo Credentials
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => fillDemo("traveler@ethiotravel.com", "TravelerPassword123!")}
                    className="text-left text-xs text-teal-700 hover:underline font-medium"
                  >
                    👉 Fill Traveler: traveler@ethiotravel.com
                  </button>
                  <button
                    type="button"
                    onClick={() => fillDemo("demo@ethiotravel.com", "AgencyPassword123!")}
                    className="text-left text-xs text-slate-600 hover:underline font-medium"
                  >
                    👉 Fill Agency: demo@ethiotravel.com
                  </button>
                  <button
                    type="button"
                    onClick={() => fillDemo("admin@ethiotravel.com", "AdminPassword123!")}
                    className="text-left text-xs text-purple-700 hover:underline font-medium"
                  >
                    👉 Fill Admin: admin@ethiotravel.com
                  </button>
                </div>
              </div>

              <div className="my-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs text-slate-400">OR</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <p className="text-center text-sm text-slate-500">
                New to EthioTravel Hub?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-teal-700 hover:text-teal-800"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    returnTo: search.returnTo ? String(search.returnTo) : undefined,
  }),
  component: LoginPage,
});
