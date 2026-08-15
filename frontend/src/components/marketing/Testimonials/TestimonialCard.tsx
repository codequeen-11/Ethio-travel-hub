import { Quote, Star } from "lucide-react";

import type { Testimonial } from "#/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({
  testimonial,
}: TestimonialCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
      {/* Rating */}
      <div className="flex items-center gap-1">
        {Array.from({ length: testimonial.rating }).map(
          (_, index) => (
            <Star
              key={index}
              className="h-4 w-4 fill-current text-amber-400"
            />
          ),
        )}
      </div>

      {/* Quote */}
      <div className="relative mt-6">
        <Quote className="absolute -left-1 -top-3 h-8 w-8 text-teal-100" />

        <p className="relative text-base leading-7 text-slate-700">
          "{testimonial.quote}"
        </p>
      </div>

      {/* Author */}
      <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="h-11 w-11 rounded-full object-cover"
          loading="lazy"
        />

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-900">
            {testimonial.name}
          </p>

          <p className="text-xs text-slate-500">
            {testimonial.role} · {testimonial.location}
          </p>
        </div>
      </div>
    </article>
  );
}