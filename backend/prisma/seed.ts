import {
  PrismaClient,
  UserRole,
  UserStatus,
  TourCategory,
  AccommodationType,
  VehicleType,
} from "@prisma/client";

import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌍 Seeding EthioTravel Hub...");

  const passwordHash = await bcrypt.hash("AgencyPassword123!", 12);

  const agencyUser = await prisma.user.upsert({
    where: {
      email: "demo@ethiotravel.com",
    },
    update: {},
    create: {
      fullName: "EthioTravel Demo Agency",
      email: "demo@ethiotravel.com",
      passwordHash,
      role: UserRole.AGENCY,
      status: UserStatus.ACTIVE,
    },
  });

  const agency = await prisma.agency.upsert({
    where: {
      ownerId: agencyUser.id,
    },
    update: {},
    create: {
      name: "EthioTravel Adventures",
      description:
        "A local Ethiopian travel agency offering unforgettable journeys across Ethiopia.",
      phone: "+251900000000",
      email: "demo@ethiotravel.com",
      location: "Addis Ababa, Ethiopia",
      ownerId: agencyUser.id,
    },
  });

  const travelerPasswordHash = await bcrypt.hash("TravelerPassword123!", 12);
  await prisma.user.upsert({
    where: { email: "traveler@ethiotravel.com" },
    update: {},
    create: {
      fullName: "Abebe Bikila",
      email: "traveler@ethiotravel.com",
      passwordHash: travelerPasswordHash,
      role: UserRole.TRAVELER,
      status: UserStatus.ACTIVE,
    },
  });
  console.log("✅ Seeded demo traveler: traveler@ethiotravel.com");

  const adminPasswordHash = await bcrypt.hash("AdminPassword123!", 12);
  await prisma.user.upsert({
    where: { email: "admin@ethiotravel.com" },
    update: {},
    create: {
      fullName: "System Administrator",
      email: "admin@ethiotravel.com",
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
    },
  });
  console.log("✅ Seeded demo admin: admin@ethiotravel.com");


  const tours = [
    {
      title: "Simien Mountains Adventure",
      slug: "simien-mountains-adventure",
      description:
        "Explore dramatic mountain landscapes, wildlife, and unforgettable highland scenery.",
      longDescription:
        "Experience the dramatic landscapes of the Simien Mountains on a carefully planned four-day adventure. Explore spectacular viewpoints, discover unique highland wildlife, and experience the natural beauty of one of Ethiopia's most remarkable destinations.",

      destination: "Simien Mountains",
      category: TourCategory.ADVENTURE,
      price: 280,
      durationDays: 4,

      imageUrl:
        "https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=1200&q=85",

      featured: true,
      groupSize: "2–12 travelers",
      difficulty: "Moderate",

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
    },

    {
      title: "Lalibela Heritage Experience",
      slug: "lalibela-heritage-tour",
      description:
        "Discover the remarkable rock-hewn churches and rich history of Lalibela.",
      longDescription:
        "Immerse yourself in the rich history and culture of Lalibela, home to the famous rock-hewn churches. This experience offers a unique opportunity to explore the architectural marvels and learn about the traditions of this UNESCO World Heritage site.",

      destination: "Lalibela",
      category: TourCategory.CULTURE,
      price: 190,
      durationDays: 3,

      imageUrl:
        "https://images.unsplash.com/photo-1602251713590-3c8c8f5c7f5a?auto=format&fit=crop&w=1200&q=85",

      featured: true,
      groupSize: "2–12 travelers",
      difficulty: "Easy",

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

      included: [
        "Professional local guide",
        "Accommodation",
        "Daily breakfast",
        "Transportation during the tour",
        "Entrance fees",
      ],

      excluded: [
        "International flights",
        "Personal expenses",
        "Travel insurance",
        "Lunch and dinner",
      ],
    },

    {
      title: "Danakil Depression Expedition",
      slug: "danakil-depression-expedition",
      description:
        "Experience one of the most extraordinary landscapes on Earth.",
      longDescription:
        "Embark on a thrilling expedition to the Danakil Depression, one of the hottest and most unique places on Earth. Witness otherworldly landscapes, salt flats, and active volcanoes.",

      destination: "Danakil Depression",
      category: TourCategory.ADVENTURE,
      price: 420,
      durationDays: 4,

      imageUrl:
        "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",

      featured: true,
      groupSize: "2–10 travelers",
      difficulty: "Challenging",

      itinerary: [
        {
          day: 1,
          title: "Arrival and desert journey",
          description:
            "Travel toward the Danakil Depression and settle into your accommodation.",
        },
        {
          day: 2,
          title: "Exploring the salt flats",
          description:
            "Discover the spectacular salt flats and geological wonders of the region.",
        },
        {
          day: 3,
          title: "Volcano exploration",
          description:
            "Explore dramatic volcanic landscapes and unique natural formations.",
        },
        {
          day: 4,
          title: "Final views and departure",
          description:
            "Enjoy your final morning in the Danakil before returning.",
        },
      ],

      included: [
        "Professional local guide",
        "Accommodation",
        "Transportation",
        "Park entrance fees",
      ],

      excluded: [
        "International flights",
        "Personal expenses",
        "Travel insurance",
      ],
    },

    {
      title: "Addis Ababa Cultural Experience",
      slug: "addis-cultural-experience",
      description:
        "Experience Ethiopian food, history, markets, and the vibrant culture of Addis Ababa.",
      longDescription:
        "Discover Addis Ababa through its history, culture, food, markets, and important landmarks.",

      destination: "Addis Ababa",
      category: TourCategory.CULTURE,
      price: 120,
      durationDays: 2,

      imageUrl:
        "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=85",

      featured: false,
      groupSize: "2–12 travelers",
      difficulty: "Easy",

      itinerary: [
        {
          day: 1,
          title: "Discover Addis Ababa",
          description:
            "Explore important cultural landmarks, museums, and local neighborhoods.",
        },
        {
          day: 2,
          title: "Markets and Ethiopian culture",
          description:
            "Experience local markets, Ethiopian food, and everyday city life.",
        },
      ],

      included: [
        "Professional local guide",
        "Transportation",
      ],

      excluded: [
        "Personal expenses",
        "Meals",
      ],
    },

    {
      title: "Bale Mountains Wildlife Escape",
      slug: "bale-mountains-wildlife",
      description:
        "Discover unique wildlife and spectacular landscapes in the Bale Mountains.",
      longDescription:
        "Explore the extraordinary wildlife, forests, and dramatic landscapes of Bale Mountains National Park.",

      destination: "Bale Mountains",
      category: TourCategory.NATURE,
      price: 350,
      durationDays: 5,

      imageUrl:
        "https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1200&q=85",

      featured: false,
      groupSize: "2–12 travelers",
      difficulty: "Moderate",

      itinerary: [
        {
          day: 1,
          title: "Journey to Bale",
          description:
            "Travel to the Bale Mountains and settle into your accommodation.",
        },
        {
          day: 2,
          title: "Wildlife exploration",
          description:
            "Explore the park and search for unique Ethiopian wildlife.",
        },
        {
          day: 3,
          title: "Mountain landscapes",
          description:
            "Discover spectacular landscapes and scenic viewpoints.",
        },
        {
          day: 4,
          title: "Forest and highland experience",
          description:
            "Explore forests and highland ecosystems with your guide.",
        },
        {
          day: 5,
          title: "Departure",
          description:
            "Enjoy a final morning in Bale before returning.",
        },
      ],

      included: [
        "Professional local guide",
        "Accommodation",
        "Transportation",
        "Park entrance fees",
      ],

      excluded: [
        "International flights",
        "Personal expenses",
        "Travel insurance",
      ],
    },

    {
      title: "Gondar Royal History Tour",
      slug: "gondar-history-tour",
      description:
        "Step into Ethiopia's royal history and explore the castles of Gondar.",
      longDescription:
        "Discover the royal history and remarkable architecture of Gondar through its famous castles and historic sites.",

      destination: "Gondar",
      category: TourCategory.HISTORY,
      price: 150,
      durationDays: 2,

      imageUrl:
        "https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?auto=format&fit=crop&w=1200&q=85",

      featured: false,
      groupSize: "2–12 travelers",
      difficulty: "Easy",

      itinerary: [
        {
          day: 1,
          title: "Explore Gondar's royal heritage",
          description:
            "Visit historic castles and learn about Ethiopia's royal past.",
        },
        {
          day: 2,
          title: "History and local culture",
          description:
            "Continue exploring important historical and cultural sites.",
        },
      ],

      included: [
        "Professional local guide",
        "Transportation",
        "Entrance fees",
      ],

      excluded: [
        "Personal expenses",
        "Meals",
      ],
    },
  ];
//   const tours = [
//     {
//   title: "Simien Mountains Adventure",
//   slug: "simien-mountains-adventure",
//   description:
//     "Explore dramatic landscapes, deep valleys, and unique wildlife in the Simien Mountains.",
//   destination: "Simien Mountains",
//   category: TourCategory.ADVENTURE,
//   price: 850,
//   durationDays: 4,
//   imageUrl:
//     "https://images.unsplash.com/photo-1548013146-72479768bada",
//   rating: 4.9,
//   reviews: 124,
//   featured: true,
//   groupSize: "2-12 travellers",
//   difficulty: "Moderate",
// },
//      {
//   title: "Lalibela Heritage Journey",
//   slug: "lalibela-heritage-journey",
//   description:
//     "Discover the extraordinary rock-hewn churches and history of Lalibela.",
//   destination: "Lalibela",
//   category: TourCategory.HISTORY,
//   price: 650,
//   durationDays: 3,
//   imageUrl:
//     "https://images.unsplash.com/photo-1596422846543-75c6fc197f07",
//   rating: 4.8,
//   reviews: 96,
//   groupSize: "2-12 travellers",
//   difficulty: "Easy",
//   featured: true,
// },
//      {
//   title: "Danakil Depression Expedition",
//   slug: "danakil-depression-expedition",
//   description:
//     "Experience one of Earth's most extraordinary landscapes.",
//   destination: "Danakil Depression",
//   category: TourCategory.ADVENTURE,
//   price: 1200,
//   durationDays: 4,
//   imageUrl:
//     "https://images.unsplash.com/photo-1500534623283-312aade485b7",
//   rating: 4.7,
//   reviews: 78,
//   featured: false,
// },
//     {
//   title: "Bale Mountains Escape",
//   slug: "bale-mountains-escape",
//   description:
//     "Enjoy highland landscapes, wildlife, forests, and spectacular scenery.",
//   destination: "Bale Mountains",
//   category: TourCategory.NATURE,
//   price: 780,
//   durationDays: 4,
//   imageUrl:
//     "https://images.unsplash.com/photo-1500534623283-312aade485b7",
//   rating: 4.8,
//   reviews: 87,
//   featured: false,
// },
//     {
//   title: "Omo Valley Cultural Experience",
//   slug: "omo-valley-cultural-experience",
//   description:
//     "Experience the diverse cultures, traditions, and landscapes of southern Ethiopia.",
//   destination: "Omo Valley",
//   category: TourCategory.CULTURE,
//   price: 1100,
//   durationDays: 5,
//   imageUrl:
//     "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5",
//   rating: 4.9,
//   reviews: 113,
//   featured: true,
// },
//   ];

//   for (const tour of tours) {
//     await prisma.tour.upsert({
//       where: {
//         slug: tour.slug,
//       },
//       update: tour,
//       create: {
//         ...tour,
//         agencyId: agency.id,
//       },
//     });
//   }

//   console.log(`✅ Created ${tours.length} tours`);
// }
 // ----------------------------------------
  // 4. Create or update tours
  // ----------------------------------------

  for (const tour of tours) {
    const {
      itinerary,
      included,
      excluded,
      ...tourData
    } = tour;

    await prisma.tour.upsert({
      where: {
        slug: tour.slug,
      },

      update: {
        ...tourData,
        agencyId: agency.id,

        itinerary: {
          deleteMany: {},
          create: itinerary,
        },

        includedItems: {
          deleteMany: {},
          create: included.map((item) => ({
            item,
          })),
        },

        excludedItems: {
          deleteMany: {},
          create: excluded.map((item) => ({
            item,
          })),
        },
      },

      create: {
        ...tourData,
        agencyId: agency.id,

        itinerary: {
          create: itinerary,
        },

        includedItems: {
          create: included.map((item) => ({
            item,
          })),
        },

        excludedItems: {
          create: excluded.map((item) => ({
            item,
          })),
        },
      },
    });

    console.log(`✅ Seeded: ${tour.title}`);
  }

  const guides = [
    {
      fullName: "Dawit Tesfaye",
      slug: "dawit-tesfaye-simien-mountains",
      bio: "Ministry-certified mountain expedition leader with 11 years guiding high-altitude treks across the Simien Mountains National Park, Ras Dashen summits, and gelada habitats.",
      region: "Simien Mountains",
      languages: ["English", "Amharic", "French"],
      specialties: ["Highland Trekking", "Wildlife Tracking", "Photography Expeditions"],
      yearsExperience: 11,
      dailyRateUSD: 65,
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      verified: true,
      rating: 4.9,
      reviewCount: 42,
      licenseNumber: "MOT-ETH-SM-2015-084",
      phone: "+251 911 452 810",
      email: "dawit.guides@ethiotravel.com",
    },
    {
      fullName: "Selamawit Hailu",
      slug: "selamawit-hailu-lalibela",
      bio: "Historian and cultural heritage guide specializing in the 12th-century monolithic rock-hewn churches of Lalibela, ancient Orthodox liturgical traditions, and Tigray cliff monasteries.",
      region: "Lalibela",
      languages: ["English", "Amharic", "Italian", "German"],
      specialties: ["Rock-Hewn Churches", "Sacred History", "Cultural Immersion"],
      yearsExperience: 9,
      dailyRateUSD: 55,
      avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
      verified: true,
      rating: 5.0,
      reviewCount: 58,
      licenseNumber: "MOT-ETH-LB-2017-112",
      phone: "+251 912 784 301",
      email: "selamawit.guides@ethiotravel.com",
    },
    {
      fullName: "Yohannes Mekonnen",
      slug: "yohannes-mekonnen-danakil",
      bio: "Expedition safety specialist and volcanology enthusiast leading 4x4 desert convoys through the Danakil Depression, Dallol sulfur springs, and Erta Ale lava lakes.",
      region: "Danakil Depression",
      languages: ["English", "Amharic", "Tigrinya", "Afar"],
      specialties: ["Desert Expeditions", "Volcano Logistics", "4x4 Overlanding"],
      yearsExperience: 12,
      dailyRateUSD: 80,
      avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
      verified: true,
      rating: 4.8,
      reviewCount: 37,
      licenseNumber: "MOT-ETH-AF-2014-029",
      phone: "+251 914 219 045",
      email: "yohannes.guides@ethiotravel.com",
    },
    {
      fullName: "Beka Tadesse",
      slug: "beka-tadesse-bale-mountains",
      bio: "Naturalist and ornithologist born near Dinsho, offering private wildlife tracking for the Ethiopian wolf, mountain nyala, and endemic birds of the Bale Mountains & Harenna Forest.",
      region: "Bale Mountains",
      languages: ["English", "Afaan Oromo", "Amharic"],
      specialties: ["Birdwatching", "Ethiopian Wolf Tracking", "Eco-Tourism"],
      yearsExperience: 8,
      dailyRateUSD: 60,
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      verified: true,
      rating: 4.9,
      reviewCount: 29,
      licenseNumber: "MOT-ETH-BM-2018-065",
      phone: "+251 913 884 120",
      email: "beka.guides@ethiotravel.com",
    },
    {
      fullName: "Hanna Girma",
      slug: "hanna-girma-addis-ababa",
      bio: "Addis Ababa culinary ambassador and museum docent curating Ethiopian coffee ceremony walks, Merkato spice market explorations, Entoto panoramas, and National Museum tours.",
      region: "Addis Ababa",
      languages: ["English", "Amharic", "Spanish", "French"],
      specialties: ["Coffee & Culinary Tours", "City Heritage", "Art & Museums"],
      yearsExperience: 6,
      dailyRateUSD: 45,
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      verified: true,
      rating: 4.9,
      reviewCount: 64,
      licenseNumber: "MOT-ETH-AA-2020-218",
      phone: "+251 911 903 441",
      email: "hanna.guides@ethiotravel.com",
    },
    {
      fullName: "Tarekegn Alemu",
      slug: "tarekegn-alemu-omo-valley",
      bio: "Anthropology-trained southern circuit guide facilitating respectful, community-led cultural visits across the Omo Valley tribes, Konso terraced villages, and Lake Chamo.",
      region: "Omo Valley",
      languages: ["English", "Amharic", "Afaan Oromo"],
      specialties: ["Ethnographic Tours", "Community Tourism", "Rift Valley Lakes"],
      yearsExperience: 10,
      dailyRateUSD: 70,
      avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80",
      verified: true,
      rating: 4.8,
      reviewCount: 31,
      licenseNumber: "MOT-ETH-OV-2016-091",
      phone: "+251 916 332 778",
      email: "tarekegn.guides@ethiotravel.com",
    },
  ];

  for (const guideData of guides) {
    const guide = await prisma.guide.upsert({
      where: { slug: guideData.slug },
      update: guideData,
      create: guideData,
    });
    console.log(`✅ Seeded guide: ${guide.fullName} (${guide.region})`);
  }

  const accommodations = [
    {
      name: "Limalimo Lodge",
      slug: "limalimo-lodge-simien",
      type: AccommodationType.ECO_LODGE,
      location: "Debark Escarpment",
      region: "Simien Mountains",
      description:
        "Award-winning sustainable eco-lodge perched on the edge of the Simien Mountains escarpment with panoramic sunset cliffs and rammed-earth cottages.",
      pricePerNightUSD: 240,
      rating: 4.9,
      reviewCount: 84,
      amenities: ["Cliffside Terrace", "Solar Powered", "Fireplace Lounge", "Farm-to-Table Dining", "Guided Walks"],
      imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      featured: true,
    },
    {
      name: "Sora Lodge Lalibela",
      slug: "sora-lodge-lalibela",
      type: AccommodationType.BOUTIQUE_HOTEL,
      location: "Lalibela Highlands",
      region: "Lalibela",
      description:
        "Modern stone-and-timber boutique sanctuary overlooking the Lasta valleys, just 10 minutes from the iconic rock-hewn churches.",
      pricePerNightUSD: 145,
      rating: 4.8,
      reviewCount: 61,
      amenities: ["Valley View Balconies", "Breakfast Included", "Airport Shuttle", "Wi-Fi", "Coffee Bar"],
      imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      featured: true,
    },
    {
      name: "Bale Mountain Lodge",
      slug: "bale-mountain-lodge-harenna",
      type: AccommodationType.ECO_LODGE,
      location: "Harenna Cloud Forest",
      region: "Bale Mountains",
      description:
        "Intimate wilderness lodge nestled inside Katcha Clearing in the Bale Mountains National Park—ideal base for Ethiopian wolf & birding safaris.",
      pricePerNightUSD: 270,
      rating: 4.9,
      reviewCount: 47,
      amenities: ["Wood-Burning Stoves", "All Meals Included", "Hydro-Electric", "Wildlife Briefings"],
      imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
      featured: true,
    },
    {
      name: "Kuriftu Resort & Spa Lake Tana",
      slug: "kuriftu-resort-bahir-dar",
      type: AccommodationType.RESORT,
      location: "Bahir Dar Waterfront",
      region: "Bahir Dar",
      description:
        "Lush lakeside resort on the shores of Lake Tana featuring infinity pool decks, traditional stone architecture, spa rituals, and boat jetty access.",
      pricePerNightUSD: 190,
      rating: 4.7,
      reviewCount: 112,
      amenities: ["Lakefront Pool", "Full-Service Spa", "Private Boat Jetty", "Restaurant & Lounge"],
      imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      featured: false,
    },
    {
      name: "Entoto Heritage Boutique Stay",
      slug: "entoto-heritage-addis",
      type: AccommodationType.GUESTHOUSE,
      location: "Bole / Kazanchis, Addis Ababa",
      region: "Addis Ababa",
      description:
        "Warm Ethiopian hospitality in central Addis Ababa featuring contemporary suites, courtyard buna roastery, and complimentary Bole Airport pickup.",
      pricePerNightUSD: 85,
      rating: 4.8,
      reviewCount: 95,
      amenities: ["Free Airport Pickup", "High-Speed Wi-Fi", "Traditional Breakfast", "24/7 Reception"],
      imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80",
      featured: false,
    },
  ];

  for (const acc of accommodations) {
    const item = await prisma.accommodation.upsert({
      where: { slug: acc.slug },
      update: acc,
      create: acc,
    });
    console.log(`✅ Seeded stay: ${item.name} (${item.region})`);
  }

  const transports = [
    {
      title: "Toyota Land Cruiser V8 4x4 + Expedition Driver",
      slug: "toyota-land-cruiser-4x4-expedition",
      vehicleType: VehicleType.FOUR_BY_FOUR,
      location: "Addis Ababa / Nationwide",
      capacity: 5,
      includesDriver: true,
      description:
        "Heavy-duty air-conditioned 4x4 Land Cruiser equipped with dual spare tires, roof rack, and experienced bilingual expedition driver for Danakil, Omo Valley, and Bale.",
      dailyRateUSD: 165,
      features: ["Licensed Driver Included", "Air Conditioning", "Satellite Comms Ready", "Unlimited Regional Mileage"],
      imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      rating: 4.9,
    },
    {
      title: "Bole International Airport VIP Private Transfer",
      slug: "bole-airport-vip-transfer",
      vehicleType: VehicleType.AIRPORT_SHUTTLE,
      location: "Addis Ababa (ADD)",
      capacity: 4,
      includesDriver: true,
      description:
        "Stress-free meet-and-greet pickup directly outside Bole International Airport arrivals with flight tracking and direct drop-off to any Addis Ababa hotel.",
      dailyRateUSD: 35,
      features: ["Flight Delay Tracking", "Meet & Greet Sign", "Bottled Water", "24/7 Availability"],
      imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
      rating: 4.9,
    },
    {
      title: "Toyota HiAce 12-Seater Group Minibus",
      slug: "toyota-hiace-12-seater-minibus",
      vehicleType: VehicleType.MINIBUS,
      location: "Northern Circuit (Gondar / Bahir Dar / Lalibela)",
      capacity: 12,
      includesDriver: true,
      description:
        "Spacious high-roof tourist minibus ideal for family groups and cultural tours along paved northern highways with generous luggage compartment.",
      dailyRateUSD: 130,
      features: ["12 Reclining Seats", "Experienced Driver", "AC & PA Mic", "Roof Luggage Carrier"],
      imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
      rating: 4.7,
    },
    {
      title: "Highland Comfort SUV + Chauffeur",
      slug: "highland-comfort-suv-chauffeur",
      vehicleType: VehicleType.SUV,
      location: "Addis Ababa, Hawassa & Rift Valley",
      capacity: 4,
      includesDriver: true,
      description:
        "Smooth executive SUV charter for business travelers, diplomatic guests, and Rift Valley weekend getaways to Bishoftu, Langano, and Hawassa.",
      dailyRateUSD: 95,
      features: ["English-Speaking Chauffeur", "Leather Interior", "Fuel & Insurance Included", "USB Charging"],
      imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
      rating: 4.8,
    },
  ];

  for (const tr of transports) {
    const item = await prisma.transportOption.upsert({
      where: { slug: tr.slug },
      update: tr,
      create: tr,
    });
    console.log(`✅ Seeded transport: ${item.title}`);
  }

  console.log("🎉 Database seed completed successfully!");
}

main()
  .catch((error) => {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });