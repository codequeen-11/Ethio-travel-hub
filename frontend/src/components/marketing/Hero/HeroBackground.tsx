
interface HeroBackgroundProps {
  image: string;
  location: string;
  slideKey: number;
}

export function HeroBackground({
  image,
  location,
  slideKey,
}: HeroBackgroundProps) {
  return (
    <>
      <div
        key={slideKey}
        className="absolute inset-0 animate-hero-image bg-cover bg-center"
        style={{
          backgroundImage: `url(${image})`,
        }}
      />

      {/* Main readability overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Left-side gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

      {/* Bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/65 to-transparent" />

      {/* Location */}
      <div className="absolute bottom-24 right-5 hidden rounded-full border border-white/20 bg-black/25 px-4 py-2 text-sm text-white backdrop-blur-md sm:block lg:right-10">
        📍 {location}
      </div>
    </>
  );
}