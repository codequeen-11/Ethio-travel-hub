import { ArrowRight, Check } from "lucide-react";

import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

import { travelFeatures } from "#/data/features";

export function WhyEthioTravel() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left content */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Why EthioTravel Hub
            </span>

            <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Travel with confidence. Experience Ethiopia differently.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              We bring destinations, experiences, and local tourism
              providers together so travelers can discover Ethiopia
              with less friction and more confidence.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "Discover experiences from local tourism providers",
                "Compare destinations and tour experiences",
                "Plan trips around your interests",
                "Keep your travel journey in one place",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                    <Check className="h-3.5 w-3.5" />
                  </span>

                  <span className="text-sm leading-6 text-slate-700 sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button className="mt-8">
              Explore EthioTravel Hub
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Right feature grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {travelFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.id}
                  className={`group rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    index === 0
                      ? "border-teal-100 bg-teal-50"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Icon className="h-6 w-6 text-teal-700" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}