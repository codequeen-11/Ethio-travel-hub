import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Check,
  ChevronDown,
  Compass,
  Globe,
  Home,
  Info,
  LogOut,
  Mail,
  Menu,
  ShieldCheck,
  User as UserIcon,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";

import { Container } from "#/components/common/Container";
import { Logo } from "#/components/common/Logo";
import { Button } from "#/components/ui/Button";
import { clearAuthSession, getStoredUser, type User } from "#/lib/auth";
import { type Currency, useCurrency } from "#/lib/currency";
import { LANGUAGE_OPTIONS, useLanguage } from "#/lib/i18n";

type OpenMenu = "language" | "currency" | "more" | "user" | null;

const CURRENCY_OPTIONS: Array<{
  code: Currency;
  symbol: string;
  label: string;
}> = [
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "ETB", symbol: "ብር", label: "Ethiopian Birr" },
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [user, setUser] = useState<User | null>(null);
  const [currency, setCurrency] = useCurrency();
  const { language, setLanguage, t } = useLanguage();
  const navRef = useRef<HTMLElement | null>(null);

  const primaryLinks = [
    { to: "/tours", label: t.nav.tours },
    { to: "/destinations", label: t.nav.destinations },
    { to: "/hotels", label: t.nav.hotels },
    { to: "/guides", label: t.nav.guides },
    { to: "/plan", label: t.nav.planner },
  ];

  const moreLinks = [
    { to: "/", label: t.nav.home, icon: Home },
    { to: "/about", label: t.nav.about, icon: Info },
    { to: "/contact", label: t.nav.contact, icon: Mail },
  ];

  const mobileLinks = [
    { to: "/", label: t.nav.home },
    ...primaryLinks,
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
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
      setOpenMenu(null);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeAllMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const toggleMenu = (menu: Exclude<OpenMenu, null>) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const handleLogout = () => {
    clearAuthSession();
    setUser(null);
    closeAllMenus();
    navigate({ to: "/" });
  };

  const activeLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];
  const activeCurrencyOption =
    CURRENCY_OPTIONS.find((opt) => opt.code === currency) ?? CURRENCY_OPTIONS[0];

  const isSolid = scrolled || mobileOpen || location.pathname !== "/";

  const pillSurfaceClass = isSolid
    ? "border-slate-200 bg-slate-50/90 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
    : "border-white/25 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md";

  const portalDestination =
    user?.role === "ADMIN"
      ? { to: "/admin" as const, label: t.nav.adminConsole, icon: ShieldCheck }
      : user?.role === "AGENCY"
        ? { to: "/agency/dashboard" as const, label: t.nav.agencyPortal, icon: Building2 }
        : { to: "/my-bookings" as const, label: t.nav.myBookings, icon: Compass };

  const PortalIcon = portalDestination.icon;

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isSolid
          ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4 xl:gap-8">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeAllMenus}
            className="shrink-0"
            aria-label="EthioTravel Hub home"
          >
            <Logo light={!isSolid} />
          </Link>

          {/* Desktop Primary Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-4 xl:gap-6 lg:flex"
          >
            {primaryLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpenMenu(null)}
                activeProps={{
                  className: isSolid
                    ? "text-teal-700 font-semibold"
                    : "text-white font-semibold",
                }}
                inactiveProps={{
                  className: isSolid
                    ? "text-slate-600 hover:text-teal-700"
                    : "text-white/85 hover:text-white",
                }}
                className="relative whitespace-nowrap text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* More Dropdown (Home, About, Contact) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("more")}
                aria-expanded={openMenu === "more"}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
                  isSolid
                    ? "text-slate-600 hover:text-teal-700"
                    : "text-white/85 hover:text-white"
                }`}
              >
                <span>{t.nav.more}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "more" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "more" && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5"
                >
                  {moreLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-teal-50 hover:text-teal-800"
                      >
                        <Icon className="h-4 w-4 text-teal-600" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Right Controls (Language Dropdown + Currency Dropdown + Account) */}
          <div className="hidden items-center gap-2.5 lg:flex shrink-0">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("language")}
                aria-expanded={openMenu === "language"}
                aria-haspopup="listbox"
                aria-label={t.nav.language}
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition ${pillSurfaceClass}`}
              >
                <Globe className="h-3.5 w-3.5 shrink-0 opacity-80" />
                <span>{activeLangOption.shortLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                    openMenu === "language" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "language" && (
                <div
                  role="listbox"
                  aria-label={t.nav.language}
                  className="absolute right-0 top-full mt-2 w-44 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5"
                >
                  <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.nav.language}
                  </div>
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setLanguage(opt.code);
                          setOpenMenu(null);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition ${
                          selected
                            ? "bg-teal-50 font-semibold text-teal-900"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="inline-block w-7 font-bold text-teal-700">
                            {opt.shortLabel}
                          </span>
                          <span>{opt.nativeLabel}</span>
                        </span>
                        {selected && <Check className="h-3.5 w-3.5 text-teal-700" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Currency Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("currency")}
                aria-expanded={openMenu === "currency"}
                aria-haspopup="listbox"
                aria-label={t.nav.displayCurrency}
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition ${pillSurfaceClass}`}
              >
                <span className="font-bold">{activeCurrencyOption.symbol}</span>
                <span>{activeCurrencyOption.code}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                    openMenu === "currency" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "currency" && (
                <div
                  role="listbox"
                  aria-label={t.nav.displayCurrency}
                  className="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5"
                >
                  <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.nav.displayCurrency}
                  </div>
                  {CURRENCY_OPTIONS.map((opt) => {
                    const selected = currency === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setCurrency(opt.code);
                          setOpenMenu(null);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition ${
                          selected
                            ? "bg-teal-50 font-semibold text-teal-900"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="inline-flex h-5 w-6 items-center justify-center rounded-md bg-slate-100 font-bold text-slate-800">
                            {opt.symbol}
                          </span>
                          <span>
                            {opt.code} · {opt.label}
                          </span>
                        </span>
                        {selected && <Check className="h-3.5 w-3.5 text-teal-700" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Auth / User Account Dropdown */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to={portalDestination.to}
                  onClick={() => setOpenMenu(null)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition whitespace-nowrap ${
                    user.role === "ADMIN"
                      ? isSolid
                        ? "border-purple-200 bg-purple-50 text-purple-900 hover:bg-purple-100"
                        : "border-purple-400/40 bg-purple-600/30 text-white hover:bg-purple-600/40 backdrop-blur-md"
                      : user.role === "AGENCY"
                        ? isSolid
                          ? "border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100"
                          : "border-amber-400/40 bg-amber-500/25 text-white hover:bg-amber-500/35 backdrop-blur-md"
                        : isSolid
                          ? "border-teal-200/80 bg-teal-50 text-teal-800 hover:bg-teal-100"
                          : "border-white/25 bg-white/15 text-white hover:bg-white/25 backdrop-blur-md"
                  }`}
                >
                  <PortalIcon className="h-3.5 w-3.5" />
                  <span>{portalDestination.label}</span>
                </Link>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => toggleMenu("user")}
                    aria-expanded={openMenu === "user"}
                    aria-haspopup="menu"
                    className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition ${pillSurfaceClass}`}
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white">
                      {user.fullName.charAt(0).toUpperCase()}
                    </span>
                    <span className="max-w-[84px] truncate">
                      {user.fullName.split(" ")[0]}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                        openMenu === "user" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openMenu === "user" && (
                    <div
                      role="menu"
                      className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-black/5"
                    >
                      <div className="border-b border-slate-100 px-2.5 pb-2.5 pt-1">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {user.fullName}
                        </p>
                        <p className="truncate text-xs text-slate-500">{user.email}</p>
                        <span className="mt-1.5 inline-block rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-800">
                          {user.role}
                        </span>
                      </div>

                      <div className="pt-1.5 space-y-0.5">
                        <Link
                          to={portalDestination.to}
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                          <PortalIcon className="h-3.5 w-3.5 text-teal-600" />
                          <span>{portalDestination.label}</span>
                        </Link>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          <LogOut className="h-3.5 w-3.5" />
                          <span>{t.nav.signOut}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" onClick={() => setOpenMenu(null)}>
                  <Button variant={isSolid ? "outline" : "ghost"} size="sm">
                    {t.nav.login}
                  </Button>
                </Link>

                <Link to="/register" onClick={() => setOpenMenu(null)}>
                  <Button size="sm">{t.nav.getStarted}</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden ${
              isSolid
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

      {/* Mobile Navigation Drawer */}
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
            {mobileLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeAllMenus}
                activeProps={{
                  className:
                    "border-b border-slate-100 py-3.5 text-base font-semibold text-teal-700",
                }}
                inactiveProps={{
                  className:
                    "border-b border-slate-100 py-3.5 text-base font-medium text-slate-700 hover:text-teal-700",
                }}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <Link
                to={portalDestination.to}
                onClick={closeAllMenus}
                className="border-b border-slate-100 py-3.5 text-base font-semibold text-teal-800 flex items-center gap-2"
              >
                <PortalIcon className="h-4 w-4 text-teal-600" />
                {portalDestination.label}
              </Link>
            )}

            {/* Mobile Language & Currency Selectors */}
            <div className="mt-4 grid grid-cols-1 gap-3 border-y border-slate-100 py-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {t.nav.language}
                </span>
                <select
                  value={language}
                  onChange={(e) =>
                    setLanguage(e.target.value as "en" | "am" | "om")
                  }
                  className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-800 outline-none focus:border-teal-600"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.shortLabel} — {opt.nativeLabel}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {t.nav.displayCurrency}
                </span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-800 outline-none focus:border-teal-600"
                >
                  {CURRENCY_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.symbol} {opt.code} — {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {user ? (
                <div className="flex w-full flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <UserIcon className="h-4 w-4 text-teal-600" />
                    <span>
                      {user.fullName} ({user.role})
                    </span>
                  </div>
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
                  <Link
                    to="/login"
                    onClick={closeAllMenus}
                    className="w-full sm:flex-1"
                  >
                    <Button variant="outline" className="w-full">
                      {t.nav.login}
                    </Button>
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeAllMenus}
                    className="w-full sm:flex-1"
                  >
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
