import { ArrowRight, Quote, Star } from "lucide-react";

import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

import { testimonials } from "#/data/testimonials";
import { TestimonialCard } from "./TestimonialCard";

export function Testimonials() {
  const [featured, ...secondary] = testimonials;

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Traveler stories
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Experiences worth sharing
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Hear from travelers discovering Ethiopia through local
              experiences and unforgettable journeys.
            </p>
          </div>

          <Button
            variant="outline"
            className="w-fit"
          >
            Read all stories
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Reviews */}
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Featured testimonial */}
          <article className="relative overflow-hidden rounded-3xl bg-slate-900 p-7 text-white sm:p-10">
            <Quote className="absolute -right-6 -top-6 h-40 w-40 text-white/5" />

            <div className="relative">
              {/* Rating */}
              <div className="flex items-center gap-1">
                {Array.from({
                  length: featured.rating,
                }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-5 w-5 fill-current text-amber-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mt-8 max-w-3xl text-2xl font-medium leading-9 tracking-tight sm:text-3xl sm:leading-10">
                "{featured.quote}"
              </blockquote>

              {/* Author */}
              <div className="mt-10 flex items-center gap-4">
                <img
                  src={featured.avatar}
                  alt={featured.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-white/20"
                />

                <div>
                  <p className="font-semibold">
                    {featured.name}
                  </p>

                  <p className="mt-1 text-sm text-white/60">
                    {featured.role} · {featured.location}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Secondary testimonials */}
          <div className="grid gap-5">
            {secondary.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}