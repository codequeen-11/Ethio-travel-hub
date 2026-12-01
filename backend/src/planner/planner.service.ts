import { Injectable } from "@nestjs/common";
import { TourCategory } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { GenerateItineraryDto } from "./dto/generate-itinerary.dto";

interface DayTemplate {
  baseCity: string;
  regionTag: "northern-circuit" | "danakil-east" | "southern-circuit" | "addis";
  styles: Array<GenerateItineraryDto["travelStyle"]>;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  diningTip: string;
  overnight: string;
}

const ETHIOPIA_DAY_TEMPLATES: DayTemplate[] = [
  {
    baseCity: "Addis Ababa",
    regionTag: "addis",
    styles: ["culture", "culinary", "mixed", "adventure", "wildlife"],
    title: "Addis Ababa Arrival, National Museum & Coffee Ceremony",
    morning:
      "Arrive at Bole International Airport, transfer to your hotel, and visit the National Museum to see the 3.2-million-year-old fossil 'Lucy' (Dinkinesh).",
    afternoon:
      "Ascend Mount Entoto for panoramic highland views and explore Merkato's vibrant spice and textile lanes with your local guide.",
    evening:
      "Experience an authentic three-round Ethiopian buna (coffee) ceremony roasted over frankincense embers.",
    diningTip: "Doro Wat & freshly fermented teff injera at a traditional cultural restaurant.",
    overnight: "Addis Ababa",
  },
  {
    baseCity: "Lalibela",
    regionTag: "northern-circuit",
    styles: ["culture", "mixed"],
    title: "Monolithic Rock-Hewn Churches of Lalibela",
    morning:
      "Morning flight to Lalibela and guided walk through the northern cluster of 12th-century UNESCO rock-hewn sanctuaries, including Bete Medhane Alem.",
    afternoon:
      "Explore the subterranean tunnels connecting Bete Emanuel and descend into the iconic cruciform Bete Giyorgis (Church of St. George).",
    evening:
      "Sunset overlook above the Lasta mountains followed by traditional honey wine (Tej) tasting.",
    diningTip: "Spiced red lentil Misir Wat and highland lamb tibs in Lalibela.",
    overnight: "Lalibela",
  },
  {
    baseCity: "Gondar",
    regionTag: "northern-circuit",
    styles: ["culture", "mixed"],
    title: "Royal Enclosure of Gondar & Debre Berhan Selassie",
    morning:
      "Travel to Gondar, the 17th-century 'Camelot of Africa', and tour the stone castles of Emperor Fasilides and the Royal Enclosure.",
    afternoon:
      "Visit Fasilides' Bath and admire the painted winged-angel ceiling at Debre Berhan Selassie Church.",
    evening:
      "Stroll Gondar's historic piazza and enjoy live masinko folk music.",
    diningTip: "Sizzling Derek Tibs with awaze chili dip and local Gondar injera.",
    overnight: "Gondar",
  },
  {
    baseCity: "Simien Mountains",
    regionTag: "northern-circuit",
    styles: ["adventure", "wildlife", "mixed"],
    title: "Simien Mountains Escarpment & Gelada Troops",
    morning:
      "Drive to Debark to pick up park permits and trek along the dramatic Sankaber ridge at 3,250m elevation.",
    afternoon:
      "Walk alongside peaceful troops of endemic Gelada monkeys and take in sweeping views of the Jinbar Waterfall canyon.",
    evening:
      "Fireside mountain tea and stargazing at high-altitude eco-lodge or camp.",
    diningTip: "Warm highland lentil soup, roasted barley kolo, and ginger tea.",
    overnight: "Simien Mountains Lodge / Camp",
  },
  {
    baseCity: "Simien Mountains",
    regionTag: "northern-circuit",
    styles: ["adventure", "wildlife"],
    title: "Chennek Ridge & Walia Ibex Search",
    morning:
      "Early ascent toward Imet Gogo (3,926m) or Chennek for the most dramatic cliff panoramas in the Horn of Africa.",
    afternoon:
      "Spot endangered Walia Ibex along rocky ledges and Lammergeier vultures gliding over the Abyssinian rift.",
    evening:
      "Return trek to base camp and hearty mountain supper.",
    diningTip: "Fresh highland trout or vegetable shiro stew.",
    overnight: "Simien Mountains / Gondar",
  },
  {
    baseCity: "Bahir Dar & Lake Tana",
    regionTag: "northern-circuit",
    styles: ["culture", "wildlife", "mixed"],
    title: "Lake Tana Island Monasteries & Blue Nile Falls",
    morning:
      "Private boat cruise across Lake Tana to the Zege Peninsula to see illuminated 14th-century murals inside Ura Kidane Mehret.",
    afternoon:
      "Excursion to Tis Abay (Blue Nile Falls) and hike across the historic Portuguese stone bridge.",
    evening:
      "Lakeside promenade at sunset watching hippos and papyrus tankwa boats.",
    diningTip: "Grilled Lake Tana tilapia with mitmita herb butter.",
    overnight: "Bahir Dar",
  },
  {
    baseCity: "Danakil Depression",
    regionTag: "danakil-east",
    styles: ["adventure", "mixed"],
    title: "Hamed Ela Salt Flats & Camel Caravans",
    morning:
      "Fly to Semera or Mekelle and join a 4x4 desert convoy descending into the Afar Triangle below sea level.",
    afternoon:
      "Witness traditional Afar salt miners cutting salt bars at Lake Asale and watch camel caravans cross the horizon.",
    evening:
      "Open-air desert dinner and starlit sleeping under the Afar sky at Hamed Ela.",
    diningTip: "Freshly baked desert flatbread, grilled meats, and chilled mango juice.",
    overnight: "Hamed Ela Desert Camp",
  },
  {
    baseCity: "Danakil Depression",
    regionTag: "danakil-east",
    styles: ["adventure", "mixed"],
    title: "Dallol Geothermal Springs & Erta Ale Volcano",
    morning:
      "Sunrise photography across Dallol's neon sulfur pools, acid springs, and towering salt canyons.",
    afternoon:
      "4x4 expedition across solidified basalt fields toward Erta Ale base camp.",
    evening:
      "Guided night hike to the rim of Erta Ale's active lava crater.",
    diningTip: "Expedition camp hot meal with electrolyte hydration and spiced tea.",
    overnight: "Erta Ale Rim Camp",
  },
  {
    baseCity: "Bale Mountains",
    regionTag: "southern-circuit",
    styles: ["wildlife", "adventure", "mixed"],
    title: "Sanetti Plateau & Ethiopian Wolf Tracking",
    morning:
      "Ascend the Sanetti Plateau above 4,000m—Africa's largest Afro-alpine habitat—tracking the rare red Ethiopian Wolf.",
    afternoon:
      "Descend through the misty canopy of Harenna Cloud Forest searching for Bale monkeys and giant forest hogs.",
    evening:
      "Relax at Dinsho or Bale eco-lodge with local Oromo wild forest honey.",
    diningTip: "Wild Bale forest honey pancakes and organic roasted Oromia coffee.",
    overnight: "Bale Mountains Eco-Lodge",
  },
  {
    baseCity: "Arba Minch & Lake Chamo",
    regionTag: "southern-circuit",
    styles: ["wildlife", "culture", "mixed"],
    title: "Nech Sar Savanna & Lake Chamo Boat Safari",
    morning:
      "Morning boat safari on Lake Chamo to spot Nile crocodiles, hippos, and African fish eagles.",
    afternoon:
      "Visit the highland Dorze weavers in the Guge Mountains and learn how enset (false banana) bread is prepared.",
    evening:
      "Cliffside dinner overlooking the twin Rift Valley lakes.",
    diningTip: "Kocho flatbread with spiced cottage cheese (Ayib) and fresh lake perch.",
    overnight: "Arba Minch",
  },
  {
    baseCity: "Omo Valley",
    regionTag: "southern-circuit",
    styles: ["culture", "mixed"],
    title: "Konso Terraced Villages & Omo Valley Markets",
    morning:
      "Explore the UNESCO-listed stone-walled settlements of Konso and meet local woodcarvers and weavers.",
    afternoon:
      "Continue into the lower Omo Valley to visit a vibrant weekly market shared by Hamer, Benna, and Tsemai communities.",
    evening:
      "Cultural exchange and fireside storytelling near Turmi.",
    diningTip: "Sorghum porridge, roasted goat ribs, and seasonal Rift Valley papaya.",
    overnight: "Turmi Eco-Lodge",
  },
  {
    baseCity: "Addis Ababa",
    regionTag: "addis",
    styles: ["culinary", "culture", "mixed"],
    title: "Ethiopian Coffee Origins, Craft Markets & Departure",
    morning:
      "Morning cupping session at a historic Addis Ababa roastery (Tomoca / local specialty roasters) tasting Yirgacheffe, Sidama, and Harrar beans.",
    afternoon:
      "Visit Shiro Meda handwoven cotton market and Zoma Museum eco-architecture gardens for sustainable souvenirs.",
    evening:
      "Farewell dinner with live regional dances before evening airport transfer.",
    diningTip: "Mahberawi tasting platter featuring diverse vegetarian and spiced meat stews.",
    overnight: "Departure",
  },
];

const DAILY_BUDGET_USD: Record<GenerateItineraryDto["budgetLevel"], number> = {
  budget: 95,
  standard: 185,
  luxury: 360,
};

const GROUP_MULTIPLIER: Record<GenerateItineraryDto["groupType"], number> = {
  solo: 1.15,
  couple: 1.0,
  family: 0.9,
  friends: 0.85,
};

const STYLE_CATEGORY_MAP: Record<GenerateItineraryDto["travelStyle"], TourCategory[]> = {
  culture: [TourCategory.CULTURE, TourCategory.HISTORY],
  adventure: [TourCategory.ADVENTURE, TourCategory.NATURE],
  wildlife: [TourCategory.WILDLIFE, TourCategory.NATURE],
  culinary: [TourCategory.CULTURE],
  mixed: [
    TourCategory.ADVENTURE,
    TourCategory.CULTURE,
    TourCategory.HISTORY,
    TourCategory.WILDLIFE,
    TourCategory.NATURE,
  ],
};

@Injectable()
export class PlannerService {
  constructor(private readonly prisma: PrismaService) {}

  async generate(dto: GenerateItineraryDto) {
    const regionPref = dto.regionPreference ?? "any";
    const selectedTemplates = this.pickDayTemplates(
      dto.days,
      dto.travelStyle,
      regionPref,
    );

    const dayPlans = selectedTemplates.map((template, index) => ({
      day: index + 1,
      baseCity: template.baseCity,
      title: template.title,
      morning: template.morning,
      afternoon: template.afternoon,
      evening: template.evening,
      diningTip: template.diningTip,
      overnight: index === dto.days - 1 ? "Departure / Addis Ababa" : template.overnight,
    }));

    const baseRate = DAILY_BUDGET_USD[dto.budgetLevel];
    const multiplier = GROUP_MULTIPLIER[dto.groupType];
    const estimatedDailyUSD = Math.round(baseRate * multiplier);
    const estimatedTotalUSD = estimatedDailyUSD * dto.days;

    // Fetch matching bookable tours and certified local guides from PostgreSQL
    const matchingCategories = STYLE_CATEGORY_MAP[dto.travelStyle];
    const [recommendedTours, recommendedGuides] = await Promise.all([
      this.prisma.tour.findMany({
        where: {
          category: { in: matchingCategories },
        },
        take: 3,
        orderBy: [{ featured: "desc" }, { rating: "desc" }],
        select: {
          id: true,
          title: true,
          slug: true,
          destination: true,
          category: true,
          price: true,
          durationDays: true,
          imageUrl: true,
          rating: true,
        },
      }),
      this.prisma.guide.findMany({
        take: 3,
        orderBy: [{ rating: "desc" }, { yearsExperience: "desc" }],
        select: {
          id: true,
          fullName: true,
          slug: true,
          region: true,
          languages: true,
          dailyRateUSD: true,
          rating: true,
          avatarUrl: true,
          yearsExperience: true,
        },
      }),
    ]);

    return {
      title: this.buildTripTitle(dto.days, dto.travelStyle, regionPref),
      summary: this.buildSummary(dto, dayPlans),
      days: dto.days,
      budgetLevel: dto.budgetLevel,
      travelStyle: dto.travelStyle,
      groupType: dto.groupType,
      estimatedDailyUSD,
      estimatedTotalUSD,
      budgetBreakdown: {
        accommodationUSD: Math.round(estimatedTotalUSD * 0.4),
        transportAndFlightsUSD: Math.round(estimatedTotalUSD * 0.3),
        guidesAndPermitsUSD: Math.round(estimatedTotalUSD * 0.18),
        foodAndCoffeeUSD: Math.round(estimatedTotalUSD * 0.12),
      },
      travelTips: this.getTravelTips(dto.travelStyle, regionPref),
      itinerary: dayPlans,
      recommendedTours: recommendedTours.map((t) => ({
        ...t,
        price: Number(t.price),
        rating: Number(t.rating),
      })),
      recommendedGuides: recommendedGuides.map((g) => ({
        ...g,
        dailyRateUSD: Number(g.dailyRateUSD),
        rating: Number(g.rating),
      })),
    };
  }

  private pickDayTemplates(
    days: number,
    travelStyle: GenerateItineraryDto["travelStyle"],
    regionPreference: NonNullable<GenerateItineraryDto["regionPreference"]>,
  ): DayTemplate[] {
    const arrival = ETHIOPIA_DAY_TEMPLATES[0];
    const departure = ETHIOPIA_DAY_TEMPLATES[ETHIOPIA_DAY_TEMPLATES.length - 1];

    if (days === 1) {
      return [arrival];
    }

    const middlePool = ETHIOPIA_DAY_TEMPLATES.slice(1, -1).filter((tpl) => {
      const regionMatch =
        regionPreference === "any" || tpl.regionTag === regionPreference;
      const styleMatch = tpl.styles.includes(travelStyle);
      return regionMatch && styleMatch;
    });

    // Fallback pool if strict filter has fewer days than requested
    const fallbackPool = ETHIOPIA_DAY_TEMPLATES.slice(1, -1).filter(
      (tpl) =>
        regionPreference === "any" ||
        tpl.regionTag === regionPreference ||
        tpl.styles.includes(travelStyle),
    );

    const combinedPool = [
      ...middlePool,
      ...fallbackPool.filter((f) => !middlePool.includes(f)),
      ...ETHIOPIA_DAY_TEMPLATES.slice(1, -1).filter(
        (t) => !middlePool.includes(t) && !fallbackPool.includes(t),
      ),
    ];

    const selectedMiddle: DayTemplate[] = [];
    for (let i = 0; i < days - 2; i++) {
      selectedMiddle.push(combinedPool[i % combinedPool.length]);
    }

    return [arrival, ...selectedMiddle, departure];
  }

  private buildTripTitle(
    days: number,
    style: GenerateItineraryDto["travelStyle"],
    region: string,
  ): string {
    const styleLabel: Record<GenerateItineraryDto["travelStyle"], string> = {
      culture: "Heritage & Cultural Odyssey",
      adventure: "Highland & Rift Adventure",
      wildlife: "Endemic Wildlife & Nature Expedition",
      culinary: "Coffee Origins & Culinary Trail",
      mixed: "Grand Ethiopian Discovery",
    };

    const regionSuffix =
      region === "northern-circuit"
        ? " (Northern Circuit)"
        : region === "danakil-east"
          ? " (Danakil & Afar)"
          : region === "southern-circuit"
            ? " (Bale & Omo Valley)"
            : "";

    return `${days}-Day Ethiopian ${styleLabel[style]}${regionSuffix}`;
  }

  private buildSummary(
    dto: GenerateItineraryDto,
    dayPlans: Array<{ baseCity: string }>,
  ): string {
    const uniqueHubs = Array.from(new Set(dayPlans.map((d) => d.baseCity)));
    return `Tailored for a ${dto.groupType} ${dto.budgetLevel}-tier trip over ${dto.days} days covering ${uniqueHubs.join(" → ")}. Includes curated cultural stops, local cuisine pairings, and matched Ethiopian tour packages.`;
  }

  private getTravelTips(
    style: GenerateItineraryDto["travelStyle"],
    region: string,
  ): string[] {
    const tips = [
      "Fly Ethiopian Airlines domestic routes (Addis → Lalibela, Gondar, Semera) to save multi-day highway transfers; international Ethiopian Airlines flyers typically receive substantial domestic fare discounts.",
      "Carry small Ethiopian Birr (ETB) notes for local coffee ceremonies, artisan markets, and rural community tips, alongside Telebirr or CBE Birr where supported.",
      "Highland destinations like Addis Ababa (2,355m), Lalibela (2,500m), and Simien Mountains (3,200m+) have cool nights—pack layered fleece and sun protection.",
    ];

    if (style === "adventure" || region === "danakil-east") {
      tips.push(
        "For the Danakil Depression, always travel in a licensed 2-vehicle 4x4 convoy with Afar local scouts and carry 4+ liters of hydration per day.",
      );
    } else if (style === "wildlife") {
      tips.push(
        "Bring binoculars (8x42) and a telephoto lens for morning Ethiopian wolf sightings on the Sanetti Plateau and Gelada herds in the Simien Mountains.",
      );
    }

    return tips;
  }
}
