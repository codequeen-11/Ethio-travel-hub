import { apiFetch } from "./api";

export interface LocalGuide {
  id: string;
  fullName: string;
  slug: string;
  bio: string;
  region: string;
  languages: string[];
  specialties: string[];
  yearsExperience: number;
  dailyRateUSD: number;
  avatarUrl?: string | null;
  verified: boolean;
  rating: number;
  reviewCount: number;
  licenseNumber?: string | null;
  phone?: string | null;
  email?: string | null;
}

export interface GetGuidesFilters {
  search?: string;
  region?: string;
  language?: string;
}

export interface CreateGuideInquiryPayload {
  travelerName: string;
  travelerEmail: string;
  preferredDate: string;
  days: number;
  groupSize: number;
  message: string;
}

export interface CreateGuideInquiryResponse {
  message: string;
  inquiry: {
    id: string;
    guideId: string;
    travelerName: string;
    travelerEmail: string;
    preferredDate: string;
    days: number;
    groupSize: number;
    status: string;
    estimatedTotalUSD: number;
  };
}

export async function getGuides(filters: GetGuidesFilters = {}): Promise<LocalGuide[]> {
  const params = new URLSearchParams();
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.region && filters.region !== "all") params.set("region", filters.region);
  if (filters.language && filters.language !== "all") params.set("language", filters.language);

  const query = params.toString();
  const res = await apiFetch<LocalGuide[]>(`/guides${query ? `?${query}` : ""}`);
  if (!Array.isArray(res)) {
    throw new Error("Unexpected response format when loading local guides");
  }
  return res;
}

export async function submitGuideInquiry(
  guideIdOrSlug: string,
  payload: CreateGuideInquiryPayload,
): Promise<CreateGuideInquiryResponse> {
  return apiFetch<CreateGuideInquiryResponse>(`/guides/${guideIdOrSlug}/inquiries`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
