
// import { Link } from "@tanstack/react-router";

interface LogoProps {
  light?: boolean;
  compact?: boolean;
}

export function Logo({
  light = false,
  compact = false,
}: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      {/* Logo mark */}
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${
          light
            ? "bg-white text-teal-700"
            : "bg-teal-700 text-white"
        }`}
      >
        EH
      </div>

      {/* Brand text */}
      {!compact && (
        <div className="hidden sm:block">
          <h2
            className={`text-base font-bold leading-tight transition-colors ${
              light ? "text-white" : "text-slate-900"
            }`}
          >
            EthioTravel Hub
          </h2>

          <p
            className={`mt-0.5 text-xs leading-tight transition-colors ${
              light ? "text-white/70" : "text-slate-500"
            }`}
          >
            Explore Ethiopia
          </p>
        </div>
      )}
    </div>
  );
} 