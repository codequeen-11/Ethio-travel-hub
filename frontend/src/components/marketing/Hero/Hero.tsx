
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Container } from "#/components/common/Container";
import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";
import { heroSlides } from "#/data/heroSlides";

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = heroSlides.length;

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % totalSlides);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + totalSlides) % totalSlides,
    );
  };

  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(nextSlide, 6000);

    return () => window.clearInterval(interval);
  }, [isPaused, totalSlides]);

  const slide = heroSlides[activeSlide];

  return (
    <section
      className="relative min-h-[680px] overflow-hidden sm:min-h-[720px] lg:min-h-[800px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <HeroBackground
        image={slide.image}
        location={slide.location}
        slideKey={slide.id}
      />

      <Container className="relative z-10 flex min-h-[680px] flex-col justify-center pt-24 sm:min-h-[720px] lg:min-h-[800px]">
        <div className="flex flex-1 items-center">
          <div
            key={slide.id}
            className="animate-hero-content"
          >
            <HeroContent
              title={slide.title}
              highlight={slide.highlight}
              description={slide.description}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pb-7">
          {/* Slide indicators */}
          <div className="flex items-center gap-2">
            {heroSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={
                  index === activeSlide ? "true" : undefined
                }
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeSlide
                    ? "w-9 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* Previous / Next */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <span className="ml-2 hidden text-sm text-white/70 sm:inline">
              {String(activeSlide + 1).padStart(2, "0")} /{" "}
              {String(totalSlides).padStart(2, "0")}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}