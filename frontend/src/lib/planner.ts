import { apiFetch } from "./api";

export type BudgetLevel = "budget" | "standard" | "luxury";
export type TravelStyle = "culture" | "adventure" | "wildlife" | "culinary" | "mixed";
export type GroupType = "solo" | "couple" | "family" | "friends";
export type RegionPreference =
  | "any"
  | "northern-circuit"
  | "danakil-east"
  | "southern-circuit";

export interface GenerateItineraryPayload {
  days: number;
  budgetLevel: BudgetLevel;
  travelStyle: TravelStyle;
  groupType: GroupType;
  regionPreference?: RegionPreference;
}

export interface PlannerDayPlan {
  day: number;
  baseCity: string;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  diningTip: string;
  overnight: string;
}

export interface PlannerRecommendedTour {
  id: string;
  title: string;
  slug: string;
  destination: string;
  category: string;
  price: number;
  durationDays: number;
  imageUrl?: string | null;
  rating: number;
}

export interface PlannerRecommendedGuide {
  id: string;
  fullName: string;
  slug: string;
  region: string;
  languages: string[];
  dailyRateUSD: number;
  rating: number;
  avatarUrl?: string | null;
  yearsExperience: number;
}

export interface GeneratedItinerary {
  title: string;
  summary: string;
  days: number;
  budgetLevel: BudgetLevel;
  travelStyle: TravelStyle;
  groupType: GroupType;
  estimatedDailyUSD: number;
  estimatedTotalUSD: number;
  budgetBreakdown: {
    accommodationUSD: number;
    transportAndFlightsUSD: number;
    guidesAndPermitsUSD: number;
    foodAndCoffeeUSD: number;
  };
  travelTips: string[];
  itinerary: PlannerDayPlan[];
  recommendedTours: PlannerRecommendedTour[];
  recommendedGuides: PlannerRecommendedGuide[];
}

export async function generateItinerary(
  payload: GenerateItineraryPayload,
): Promise<GeneratedItinerary> {
  const res = await apiFetch<GeneratedItinerary>("/planner/generate", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (!res || !Array.isArray(res.itinerary)) {
    throw new Error("Unexpected response format from itinerary planner");
  }
  return res;
}
