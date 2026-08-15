 import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
} from "lucide-react";
import { useState } from "react";
import {
  createFileRoute,
  Link,
} from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"traveler" | "agency">(
    "traveler",
  );

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-24">
        <Container>
          <div className="mx-auto max-w-md py-10 sm:py-16">
            <div className="text-center">
              <p className="text-sm font-semibold text-teal-700">
                Join EthioTravel Hub
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Create your account
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Start discovering and planning your Ethiopian
                adventures.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {/* Account type */}
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  I want to
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("traveler")}
                    className={`rounded-xl border p-4 text-left transition ${
                      role === "traveler"
                        ? "border-teal-600 bg-teal-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      Travel
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Discover and book tours
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("agency")}
                    className={`rounded-xl border p-4 text-left transition ${
                      role === "agency"
                        ? "border-teal-600 bg-teal-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      Manage tours
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Grow your travel business
                    </p>
                  </button>
                </div>
              </div>

              <form className="mt-7 space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Full name
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder="Your full name"
                    className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="register-email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email address
                  </label>

                  <input
                    id="register-email"
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="register-password"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <div className="relative mt-2">
                    <input
                      id="register-password"
                      type={
                        showPassword ? "text" : "password"
                      }
                      placeholder="Create a password"
                      className="min-h-12 w-full rounded-xl border border-slate-300 px-4 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((value) => !value)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Terms */}
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded accent-teal-700"
                  />

                  <span className="text-xs leading-5 text-slate-500">
                    I agree to the EthioTravel Hub terms and
                    privacy policy.
                  </span>
                </label>

                <Button
                  type="submit"
                  className="w-full"
                >
                  Create account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>

              {/* Benefits */}
              <div className="mt-7 border-t border-slate-100 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Why join?
                </p>

                <div className="mt-4 space-y-3">
                  {[
                    "Manage your Ethiopian adventures",
                    "Keep all bookings in one place",
                    "Connect with trusted local partners",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <Check className="h-4 w-4 text-teal-600" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-teal-700 hover:text-teal-800"
              >
                Sign in
              </Link>
            </p>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});