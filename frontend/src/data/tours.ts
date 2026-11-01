// import { getTours } from "#/lib/tours";

export interface Tour {
  id: string;
  title: string;
  location: string;
  destination: string;
  description: string;
  image: string;
  duration: number;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  featured?: boolean;

  longDescription: string;
  groupSize: string;
  difficulty: string;
  included: string[];
  excluded: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
}

export const tours: Tour[] = [
// export const tours = await getTours();
  {
    id: "simien-mountains-adventure",
    title: "Simien Mountains Adventure",
    location: "Amhara, Ethiopia",
    destination: "Simien Mountains",
    description:
      "Explore dramatic mountain landscapes, wildlife, and unforgettable highland scenery.",
    image:
      "https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=1200&q=85",
    duration: 4,
    price: 280,
    rating: 4.9,
    reviews: 124,
    category: "Adventure",
    featured: true,

    longDescription:
    "Experience the dramatic landscapes of the Simien Mountains on a carefully planned four-day adventure. Explore spectacular viewpoints, discover unique highland wildlife, and experience the natural beauty of one of Ethiopia's most remarkable destinations.",

  groupSize: "2–12 travelers",
  difficulty: "Moderate",

  included: [
    "Professional local guide",
    "Accommodation",
    "Daily breakfast",
    "Transportation during the tour",
    "Park entrance fees",
  ],

  excluded: [
    "International flights",
    "Personal expenses",
    "Travel insurance",
    "Lunch and dinner",
  ],

  itinerary: [
    {
      day: 1,
      title: "Arrival and mountain journey",
      description:
        "Travel toward the Simien Mountains, settle into your accommodation, and enjoy your first views of the highlands.",
    },
    {
      day: 2,
      title: "Explore the Simien landscape",
      description:
        "Hike through spectacular mountain scenery and discover unique wildlife with your local guide.",
    },
    {
      day: 3,
      title: "Highland adventure",
      description:
        "Continue exploring the mountains, viewpoints, valleys, and local communities.",
    },
    {
      day: 4,
      title: "Final views and departure",
      description:
        "Enjoy a final morning in the mountains before beginning the journey back.",
    },
  ],
  },
  {
    id: "lalibela-heritage-tour",
    title: "Lalibela Heritage Experience",
    location: "Amhara, Ethiopia",
    destination: "Lalibela",
    description:
      "Discover the remarkable rock-hewn churches and rich history of Lalibela.",
    image:
      "https://images.unsplash.com/photo-1602251713590-3c8c8f5c7f5a?auto=format&fit=crop&w=1200&q=85",
    duration: 3,
    price: 190,
    rating: 4.8,
    reviews: 96,
    category: "Cultural",
    featured: true,

    longDescription:
      "Immerse yourself in the rich history and culture of Lalibela, home to the famous rock-hewn churches. This experience offers a unique opportunity to explore the architectural marvels and learn about the traditions of this UNESCO World Heritage site.",

    groupSize: "2–12 travelers",
    difficulty: "Easy",

    included: [
      "Professional local guide",
      "Accommodation",
      "Daily breakfast",
      "Transportation during the tour",
      "Park entrance fees",
    ],

    excluded: [
      "International flights",
      "Personal expenses",
      "Travel insurance",
      "Lunch and dinner",
    ],

    itinerary: [
      {
        day: 1,
        title: "Arrival and cultural introduction",
        description:
          "Arrive in Lalibela and begin your journey into the heart of Ethiopian culture and history.",
      },
      {
        day: 2,
        title: "Exploring the rock-hewn churches",
        description:
          "Visit the impressive rock-hewn churches and learn about their construction and significance.",
      },
      {
        day: 3,
        title: "Local community interaction",
        description:
          "Engage with local communities and experience traditional Ethiopian hospitality.",
      },
    ],
  },
  {
    id: "danakil-depression-expedition",
    title: "Danakil Depression Expedition",
    location: "Afar, Ethiopia",
    destination: "Danakil Depression",
    description:
      "Experience one of the most extraordinary landscapes on Earth.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
    duration: 4,
    price: 420,
    rating: 4.9,
    reviews: 81,
    category: "Adventure",
    featured: true,
    longDescription:
      "Embark on a thrilling expedition to the Danakil Depression, one of the hottest and most unique places on Earth. Witness the otherworldly landscapes, salt flats, and active volcanoes that make this region a must-see for adventurous travelers.",
    groupSize: "2–10 travelers",
    difficulty: "Challenging",
    included: [
      "Professional local guide",
      "Accommodation",
      "Daily breakfast",
      "Transportation during the tour",
      "Park entrance fees",
    ],
    excluded: [
      "International flights",
      "Personal expenses",
      "Travel insurance",
      "Lunch and dinner",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival and desert journey",
        description:
          "Travel toward the Danakil Depression, settle into your accommodation, and enjoy your first views of the unique landscape.",
      },
      {
        day: 2,
        title: "Exploring the salt flats",
        description:
          "Hike through the stunning salt flats and discover the geological wonders of the region.",
      },
      {
        day: 3,
        title: "Volcano exploration",
        description:
          "Continue exploring the area, including visits to active volcanoes and unique natural formations.",
      },
      {
        day: 4,
        title: "Final views and departure",
        description:
          "Enjoy a final morning in the desert before beginning the journey back.",
      },
    ],
  },
  {
    id: "addis-cultural-experience",
    title: "Addis Ababa Cultural Experience",
    location: "Addis Ababa, Ethiopia",
    destination: "Addis Ababa",
    description:
      "Experience Ethiopian food, history, markets, and the vibrant culture of Addis Ababa.",
    image:
      "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=85",
    duration: 2,
    price: 120,
    rating: 4.7,
    reviews: 73,
    category: "Cultural",
    longDescription: "Discover an unforgettable Ethiopian experience.",
groupSize: "2–12 travelers",
difficulty: "Moderate",
included: ["Professional local guide", "Transportation"],
excluded: ["Personal expenses"],
itinerary: [
  {
    day: 1,
    title: "Experience begins",
    description: "Meet your guide and begin your journey.",
  },
],
  },
  {
    id: "bale-mountains-wildlife",
    title: "Bale Mountains Wildlife Escape",
    location: "Oromia, Ethiopia",
    destination: "Bale Mountains",
    description:
      "Discover unique wildlife and spectacular landscapes in the Bale Mountains.",
    image:
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1200&q=85",
    duration: 5,
    price: 350,
    rating: 4.8,
    reviews: 64,
    category: "Nature",
    longDescription: "Discover an unforgettable Ethiopian experience.",
groupSize: "2–12 travelers",
difficulty: "Moderate",
included: ["Professional local guide", "Transportation"],
excluded: ["Personal expenses"],
itinerary: [
  {
    day: 1,
    title: "Experience begins",
    description: "Meet your guide and begin your journey.",
  },
],
  },
  {
    id: "gondar-history-tour",
    title: "Gondar Royal History Tour",
    location: "Amhara, Ethiopia",
    destination: "Gondar",
    description:
      "Step into Ethiopia's royal history and explore the castles of Gondar.",
    image:
      "https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?auto=format&fit=crop&w=1200&q=85",
    duration: 2,
    price: 150,
    rating: 4.7,
    reviews: 58,
    category: "History",

    longDescription: "Discover an unforgettable Ethiopian experience.",
groupSize: "2–12 travelers",
difficulty: "Moderate",
included: ["Professional local guide", "Transportation"],
excluded: ["Personal expenses"],
itinerary: [
  {
    day: 1,
    title: "Experience begins",
    description: "Meet your guide and begin your journey.",
  },
],
  },
];