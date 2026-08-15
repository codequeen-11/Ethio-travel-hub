import { ArrowRight, Sparkles } from "lucide-react";

import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

export function TravelCTA() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2000&q=85"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-slate-950/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-slate-950/30" />

      <Container>
        <div className="relative mx-auto max-w-3xl text-center text-white">
          {/* Small label */}
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-amber-300" />
            Your Ethiopian adventure awaits
          </div>

          {/* Heading */}
          <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Your next Ethiopian adventure starts here.
          </h2>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            Discover remarkable places, connect with local experiences,
            and create a journey you'll remember long after you return
            home.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="bg-white text-slate-900 hover:bg-white/90"
            >
              Explore tours
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
            >
              Plan my trip
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}