 import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import {
  createFileRoute,
  Link,
} from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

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
                Access your bookings and travel plans.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <form className="space-y-5">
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
                    placeholder="you@example.com"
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

                    <button
                      type="button"
                      className="text-xs font-semibold text-teal-700 hover:text-teal-800"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative mt-2">
                    <input
                      id="login-password"
                      type={
                        showPassword ? "text" : "password"
                      }
                      placeholder="Your password"
                      className="min-h-12 w-full rounded-xl border border-slate-300 px-4 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((value) => !value)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100"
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

                <Button
                  type="submit"
                  className="w-full"
                >
                  Sign in
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs text-slate-400">
                  OR
                </span>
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
  component: LoginPage,
});