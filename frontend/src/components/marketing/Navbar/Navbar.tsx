import { useEffect, useState } from "react";
import { Building2, Compass, LogOut, Menu, ShieldCheck, User as UserIcon, X } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";

import { Container } from "#/components/common/Container";
import { Logo } from "#/components/common/Logo";
import { Button } from "#/components/ui/Button";
import { clearAuthSession, getStoredUser, type User } from "#/lib/auth";
import { useCurrency } from "#/lib/currency";
import { LANGUAGE_OPTIONS, useLanguage } from "#/lib/i18n";

export function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [currency, setCurrency] = useCurrency();
  const { language, setLanguage, t } = useLanguage();

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/tours", label: t.nav.tours },
    { to: "/destinations", label: t.nav.destinations },
    { to: "/hotels", label: t.nav.hotels },
    { to: "/guides", label: t.nav.guides },
    { to: "/plan", label: t.nav.planner },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact },
  ];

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
          <nav className="hidden items-center gap-3 xl:gap-5 lg:flex">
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
                className="relative whitespace-nowrap text-xs xl:text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 xl:gap-2.5 lg:flex shrink-0">
            {/* Language Switcher Toggle (EN | አማ | ORO) */}
            <div
              role="group"
              aria-label="Language selector"
              className={`flex items-center rounded-xl p-0.5 border text-[11px] font-semibold transition ${
                scrolled
                  ? "bg-slate-100 border-slate-200 text-slate-700"
                  : "bg-white/10 border-white/20 text-white backdrop-blur-sm"
              }`}
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  title={opt.nativeLabel}
                  className={`px-1.5 py-1 rounded-lg transition ${
                    language === opt.code
                      ? scrolled
                        ? "bg-white text-teal-900 shadow-xs font-bold"
                        : "bg-white/30 text-white font-bold"
                      : scrolled
                        ? "text-slate-500 hover:text-slate-800"
                        : "text-white/75 hover:text-white"
                  }`}
                >
                  {opt.shortLabel}
                </button>
              ))}
            </div>

            {/* Currency Switcher Toggle */}
            <div
              className={`flex items-center rounded-xl p-0.5 border text-[11px] font-semibold transition ${
                scrolled
                  ? "bg-slate-100 border-slate-200 text-slate-700"
                  : "bg-white/10 border-white/20 text-white backdrop-blur-sm"
              }`}
            >
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`px-1.5 py-1 rounded-lg transition ${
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
                className={`px-1.5 py-1 rounded-lg transition ${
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
              <div className="flex items-center gap-2">
                {user.role === "ADMIN" ? (
                  <Link
                    to="/admin"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                      scrolled
                        ? "bg-purple-50 text-purple-900 hover:bg-purple-100 border border-purple-200/80"
                        : "bg-purple-600/30 text-white hover:bg-purple-600/40 backdrop-blur-sm border border-purple-400/50"
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-purple-400" />
                    {t.nav.adminConsole}
                  </Link>
                ) : user.role === "AGENCY" ? (
                  <Link
                    to="/agency/dashboard"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                      scrolled
                        ? "bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200/80"
                        : "bg-amber-500/25 text-white hover:bg-amber-500/35 backdrop-blur-sm border border-amber-400/40"
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5 text-amber-500" />
                    {t.nav.agencyPortal}
                  </Link>
                ) : (
                  <Link
                    to="/my-bookings"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                      scrolled
                        ? "bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200/60"
                        : "bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm"
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    {t.nav.myBookings}
                  </Link>
                )}

                <span
                  className={`hidden xl:flex text-sm font-medium items-center gap-1.5 ${
                    scrolled ? "text-slate-800" : "text-white"
                  }`}
                >
                  <UserIcon className="h-4 w-4 text-teal-600" />
                  {user.fullName.split(" ")[0]}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                    scrolled
                      ? "border border-slate-200 text-slate-700 hover:bg-slate-50"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.nav.signOut}
                </button>
              </div>
            ) : (
              <>
                <Link to="/login">
                  <Button variant={scrolled ? "outline" : "ghost"} size="sm">
                    {t.nav.login}
                  </Button>
                </Link>

                <Link to="/register">
                  <Button size="sm">{t.nav.getStarted}</Button>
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
                  {t.nav.adminConsole}
                </Link>
              ) : user.role === "AGENCY" ? (
                <Link
                  to="/agency/dashboard"
                  onClick={closeMobileMenu}
                  className="border-b border-slate-100 py-4 text-base font-semibold text-amber-800 flex items-center gap-2"
                >
                  <Building2 className="h-4 w-4 text-amber-600" />
                  {t.nav.agencyPortal}
                </Link>
              ) : (
                <Link
                  to="/my-bookings"
                  onClick={closeMobileMenu}
                  className="border-b border-slate-100 py-4 text-base font-semibold text-teal-700 flex items-center gap-2"
                >
                  <Compass className="h-4 w-4" />
                  {t.nav.myBookings}
                </Link>
              )
            )}

            {/* Mobile Language Selector */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 py-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.nav.language}
              </span>
              <div className="flex items-center rounded-xl bg-slate-100 p-0.5 border border-slate-200 text-xs font-semibold">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      language === opt.code
                        ? "bg-white text-teal-900 shadow-xs font-bold"
                        : "text-slate-500"
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Currency Selector */}
            <div className="flex items-center justify-between border-y border-slate-100 py-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.nav.displayCurrency}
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
                    {t.nav.signOut}
                  </Button>
                </div>
              ) : (
                <>
                  <Link to="/login" onClick={closeMobileMenu} className="w-full sm:flex-1">
                    <Button variant="outline" className="w-full">
                      {t.nav.login}
                    </Button>
                  </Link>

                  <Link to="/register" onClick={closeMobileMenu} className="w-full sm:flex-1">
                    <Button className="w-full">{t.nav.getStarted}</Button>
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
