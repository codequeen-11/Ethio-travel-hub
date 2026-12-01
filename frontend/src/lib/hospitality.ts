import { apiFetch } from "./api";

export type AccommodationType =
  | "ECO_LODGE"
  | "BOUTIQUE_HOTEL"
  | "RESORT"
  | "GUESTHOUSE";

export type VehicleType =
  | "FOUR_BY_FOUR"
  | "MINIBUS"
  | "AIRPORT_SHUTTLE"
  | "SUV";

export interface Accommodation {
  id: string;
  name: string;
  slug: string;
  type: AccommodationType;
  location: string;
  region: string;
  description: string;
  pricePerNightUSD: number;
  rating: number;
  reviewCount: number;
  amenities: string[];
  imageUrl?: string | null;
  featured: boolean;
}

export interface TransportOption {
  id: string;
  title: string;
  slug: string;
  vehicleType: VehicleType;
  location: string;
  capacity: number;
  includesDriver: boolean;
  description: string;
  dailyRateUSD: number;
  features: string[];
  imageUrl?: string | null;
  rating: number;
}

export interface CreateHospitalityInquiryPayload {
  listingType: "ACCOMMODATION" | "TRANSPORT";
  listingId: string;
  travelerName: string;
  travelerEmail: string;
  checkInDate: string;
  durationUnits: number;
  guests: number;
  notes?: string;
}

export interface CreateHospitalityInquiryResponse {
  message: string;
  inquiry: {
    id: string;
    listingType: "ACCOMMODATION" | "TRANSPORT";
    listingName: string;
    estimatedTotalUSD: number;
  };
}

export async function getAccommodations(): Promise<Accommodation[]> {
  const res = await apiFetch<Accommodation[]>("/hospitality/accommodations");
  if (!Array.isArray(res)) {
    throw new Error("Unexpected response format when loading accommodations");
  }
  return res;
}

export async function getTransports(): Promise<TransportOption[]> {
  const res = await apiFetch<TransportOption[]>("/hospitality/transports");
  if (!Array.isArray(res)) {
    throw new Error("Unexpected response format when loading transportation options");
  }
  return res;
}

export async function submitHospitalityInquiry(
  payload: CreateHospitalityInquiryPayload,
): Promise<CreateHospitalityInquiryResponse> {
  return apiFetch<CreateHospitalityInquiryResponse>("/hospitality/inquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
