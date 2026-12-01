import {
  PrismaClient,
  UserRole,
  UserStatus,
  TourCategory,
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