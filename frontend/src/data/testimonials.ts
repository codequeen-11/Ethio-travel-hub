export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  location: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maya Anderson",
    role: "Traveler",
    quote:
      "Ethiopia completely exceeded my expectations. The experience made it easy to discover places I would never have found on my own.",
    rating: 5,
    avatar:
      "https://i.pravatar.cc/150?img=47",
    location: "United Kingdom",
  },
  {
    id: 2,
    name: "Daniel Morgan",
    role: "Adventure Traveler",
    quote:
      "The Simien Mountains experience was unforgettable. Having everything organized in one place made planning much easier.",
    rating: 5,
    avatar:
      "https://i.pravatar.cc/150?img=12",
    location: "United States",
  },
  {
    id: 3,
    name: "Sofia Bennett",
    role: "Cultural Traveler",
    quote:
      "Lalibela was incredible. I loved being able to explore Ethiopian culture while working with local tourism providers.",
    rating: 5,
    avatar:
      "https://i.pravatar.cc/150?img=32",
    location: "Germany",
  },
];