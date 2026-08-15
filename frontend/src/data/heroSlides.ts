export interface HeroSlide {
  id: number;
  title: string;
  highlight: string;
  description: string;
  image: string;
  location: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Discover the",
    highlight: "Wild Beauty of Ethiopia",
    description:
      "Explore breathtaking landscapes, ancient cultures, and unforgettable adventures across Ethiopia.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2000&q=85",
    location: "Simien Mountains",
  },
  {
    id: 2,
    title: "Walk Through",
    highlight: "History & Culture",
    description:
      "Experience Ethiopia's remarkable heritage, ancient cities, and extraordinary cultural traditions.",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=2000&q=85",
    location: "Lalibela",
  },
  {
    id: 3,
    title: "Adventure Beyond",
    highlight: "The Ordinary",
    description:
      "From dramatic landscapes to remote destinations, discover experiences you'll remember forever.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2000&q=85",
    location: "Ethiopian Highlands",
  },
];