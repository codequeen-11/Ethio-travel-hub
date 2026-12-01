import { useEffect, useState } from "react";
import { Building2, Compass, LogOut, Menu, ShieldCheck, User as UserIcon, X } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";

import { Container } from "#/components/common/Container";
import { Logo } from "#/components/common/Logo";
import { Button } from "#/components/ui/Button";
import { clearAuthSession, getStoredUser, type User } from "#/lib/auth";
import { useCurrency } from "#/lib/currency";

const links = [
  { to: "/", label: "Home" },
  { to: "/tours", label: "Tours" },
  { to: "/destinations", label: "Destinations" },
  { to: "/hotels", label: "Stays & Rides" },
  { to: "/guides", label: "Guides" },
  { to: "/plan", label: "Planner" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [currency, setCurrency] = useCurrency();

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  const handleLogout = () => {
    clearAuthSession();
    setUser(null);
    closeMobileMenu();
    navigate({ to: "/" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="shrink-0"
            aria-label="EthioTravel Hub home"
          >
            <Logo light={!scrolled} />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-4 xl:gap-6 lg:flex">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeProps={{
                  className: scrolled
                    ? "text-teal-700 font-semibold"
                    : "text-white font-semibold",
                }}
                inactiveProps={{
                  className: scrolled
                    ? "text-slate-600 hover:text-teal-700"
                    : "text-white/85 hover:text-white",
                }}
                className="relative whitespace-nowrap text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* Currency Switcher Toggle */}
            <div
              className={`flex items-center rounded-xl p-0.5 border text-xs font-semibold transition ${
                scrolled
                  ? "bg-slate-100 border-slate-200 text-slate-700"
                  : "bg-white/10 border-white/20 text-white backdrop-blur-sm"
              }`}
            >
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`px-2 py-1 rounded-lg transition ${
                  currency === "USD"
                    ? scrolled
                      ? "bg-white text-teal-900 shadow-xs font-bold"
                      : "bg-white/30 text-white font-bold"
                    : scrolled
                      ? "text-slate-500 hover:text-slate-800"
                      : "text-white/70 hover:text-white"
                }`}
              >
                $ USD
              </button>
              <button
                type="button"
                onClick={() => setCurrency("ETB")}
                className={`px-2 py-1 rounded-lg transition ${
                  currency === "ETB"
                    ? scrolled
                      ? "bg-white text-teal-900 shadow-xs font-bold"
                      : "bg-white/30 text-white font-bold"
                    : scrolled
                      ? "text-slate-500 hover:text-slate-800"
                      : "text-white/70 hover:text-white"
                }`}
              >
                ብር ETB
              </button>
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                {user.role === "ADMIN" ? (
                  <Link
                    to="/admin"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      scrolled
                        ? "bg-purple-50 text-purple-900 hover:bg-purple-100 border border-purple-200/80"
                        : "bg-purple-600/30 text-white hover:bg-purple-600/40 backdrop-blur-sm border border-purple-400/50"
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-purple-400" />
                    Admin Console
                  </Link>
                ) : user.role === "AGENCY" ? (
                  <Link
                    to="/agency/dashboard"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      scrolled
                        ? "bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200/80"
                        : "bg-amber-500/25 text-white hover:bg-amber-500/35 backdrop-blur-sm border border-amber-400/40"
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5 text-amber-500" />
                    Agency Portal
                  </Link>
                ) : (
                  <Link
                    to="/my-bookings"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      scrolled
                        ? "bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200/60"
                        : "bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm"
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    My Bookings
                  </Link>
                )}

                <span
                  className={`text-sm font-medium flex items-center gap-1.5 ${
                    scrolled ? "text-slate-800" : "text-white"
                  }`}
                >
                  <UserIcon className="h-4 w-4 text-teal-600" />
                  {user.fullName.split(" ")[0]}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    scrolled
                      ? "border border-slate-200 text-slate-700 hover:bg-slate-50"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </div>
            ) : (
              <>
                <Link to="/login">
                  <Button variant={scrolled ? "outline" : "ghost"}>
                    Login
                  </Button>
                </Link>

                <Link to="/register">
                  <Button>Get Started</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden ${
              scrolled || mobileOpen
                ? "text-slate-900 hover:bg-slate-100"
                : "text-white hover:bg-white/10"
            }`}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "max-h-[calc(100vh-5rem)] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <Container className="max-h-[calc(100vh-5rem)] overflow-y-auto py-5">
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMobileMenu}
                activeProps={{
                  className:
                    "border-b border-slate-100 py-4 text-base font-semibold text-teal-700",
                }}
                inactiveProps={{
                  className:
                    "border-b border-slate-100 py-4 text-base font-medium text-slate-700 hover:text-teal-700",
                }}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              user.role === "ADMIN" ? (
                <Link
                  to="/admin"
                  onClick={closeMobileMenu}
                  className="border-b border-slate-100 py-4 text-base font-semibold text-purple-900 flex items-center gap-2"
                >
                  <ShieldCheck className="h-4 w-4 text-purple-700" />
                  Admin Console
                </Link>
              ) : user.role === "AGENCY" ? (
                <Link
                  to="/agency/dashboard"
                  onClick={closeMobileMenu}
                  className="border-b border-slate-100 py-4 text-base font-semibold text-amber-800 flex items-center gap-2"
                >
                  <Building2 className="h-4 w-4 text-amber-600" />
                  Agency Partner Portal
                </Link>
              ) : (
                <Link
                  to="/my-bookings"
                  onClick={closeMobileMenu}
                  className="border-b border-slate-100 py-4 text-base font-semibold text-teal-700 flex items-center gap-2"
                >
                  <Compass className="h-4 w-4" />
                  My Bookings
                </Link>
              )
            )}

            {/* Mobile Currency Selector */}
            <div className="mt-4 flex items-center justify-between border-y border-slate-100 py-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Display Currency
              </span>
              <div className="flex items-center rounded-xl bg-slate-100 p-0.5 border border-slate-200 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-1 rounded-lg transition ${
                    currency === "USD"
                      ? "bg-white text-teal-900 shadow-xs font-bold"
                      : "text-slate-500"
                  }`}
                >
                  $ USD
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("ETB")}
                  className={`px-3 py-1 rounded-lg transition ${
                    currency === "ETB"
                      ? "bg-white text-teal-900 shadow-xs font-bold"
                      : "text-slate-500"
                  }`}
                >
                  ብር ETB
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {user ? (
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    Signed in as {user.fullName} ({user.role})
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </Button>
                </div>
              ) : (
                <>
                  <Link to="/login" onClick={closeMobileMenu} className="w-full sm:flex-1">
                    <Button variant="outline" className="w-full">
                      Login
                    </Button>
                  </Link>

                  <Link to="/register" onClick={closeMobileMenu} className="w-full sm:flex-1">
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
