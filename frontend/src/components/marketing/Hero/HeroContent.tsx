
import { ArrowRight, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "#/components/ui/Button";
import { useLanguage } from "#/lib/i18n";

interface HeroContentProps {
  title: string;
  highlight: string;
  description: string;
}

export function HeroContent({
  title,
  highlight,
  description,
}: HeroContentProps) {
  const { t } = useLanguage();

  return (
    <div className="max-w-3xl">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white shadow-lg backdrop-blur-md">
        <span>🇪🇹</span>
        <span>{t.hero.badge}</span>
      </div>

      <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
        {title}

        <span className="mt-2 block text-teal-300">
          {highlight}
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
        {description}
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/tours">
          <Button className="group w-full sm:w-auto bg-teal-600 text-white shadow-lg shadow-black/20 hover:bg-teal-700">
            {t.hero.exploreTours}

            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </Link>

        <Link to="/plan">
          <Button
            variant="ghost"
            className="w-full sm:w-auto border-white/30 bg-white/10 text-white hover:bg-white/20"
          >
            <Play className="mr-2 h-4 w-4" />

            {t.hero.planMyTrip}
          </Button>
        </Link>
      </div>
    </div>
  );
}