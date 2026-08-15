export interface Destination {
  id: number;
  name: string;
  region: string;
  description: string;
  image: string;
  tours: number;
}

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Lalibela",
    region: "Amhara",
    description:
      "Discover the extraordinary rock-hewn churches and centuries of Ethiopian history.",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1400&q=85",
    tours: 24,
  },
  {
    id: 2,
    name: "Simien Mountains",
    region: "Amhara",
    description:
      "Experience dramatic mountain landscapes, rare wildlife, and unforgettable hiking trails.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=85",
    tours: 18,
  },
  {
    id: 3,
    name: "Danakil Depression",
    region: "Afar",
    description:
      "Journey into one of the most otherworldly landscapes on Earth.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=85",
    tours: 12,
  },
  {
    id: 4,
    name: "Bale Mountains",
    region: "Oromia",
    description:
      "Explore high-altitude landscapes, unique wildlife, and spectacular wilderness.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=85",
    tours: 16,
  },
  {
    id: 5,
    name: "Addis Ababa",
    region: "Addis Ababa",
    description:
      "Experience Ethiopia's vibrant capital, cuisine, culture, and modern city life.",
    image:
      "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1400&q=85",
    tours: 31,
  },
];