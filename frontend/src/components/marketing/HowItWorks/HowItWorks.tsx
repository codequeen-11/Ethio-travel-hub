import {
  ArrowRight,
  CalendarDays,
  Compass,
  Sparkles,
} from "lucide-react";

import { Container } from "#/components/common/Container";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Discover",
    description:
      "Explore destinations, tours, accommodations, and experiences from across Ethiopia.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Plan",
    description:
      "Build a trip around your interests with personalized recommendations and AI-assisted itinerary planning.",
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Book",
    description:
      "Choose your experience, confirm your details, and manage your travel plans in one place.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24 lg:py-28">
      <Container>
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            How it works
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Your Ethiopian journey, made simple
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            From discovering your destination to planning and booking,
            EthioTravel Hub brings your travel journey together.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Connecting line */}
          <div className="absolute left-[16.66%] right-[16.66%] top-12 hidden h-px bg-slate-200 md:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
              >
                {/* Number / icon */}
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-teal-100 bg-teal-50 transition-transform duration-300 group-hover:scale-110" />

                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg">
                    <Icon className="h-7 w-7" />
                  </div>

                  <span className="absolute -right-1 top-0 flex h-7 min-w-7 items-center justify-center rounded-full border-2 border-white bg-slate-900 px-1.5 text-[10px] font-bold text-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-600 sm:text-base">
                  {step.description}
                </p>

                {/* Arrow between cards */}
                {step.number !== "03" && (
                  <div className="absolute -right-5 top-10 z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm md:flex">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}