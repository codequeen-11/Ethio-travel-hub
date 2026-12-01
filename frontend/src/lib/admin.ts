import { apiFetch } from "./api";

export interface AdminKPIs {
  totalUsers: number;
  totalAgencies: number;
  totalTours: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  totalRevenueUSD: number;
}

export interface AdminBookingItem {
  id: string;
  bookingNumber: string;
  totalAmount: number | string;
  status: string;
  paymentStatus: string;
  travelDate: string;
  travelers: number;
  createdAt: string;
  traveler: {
    id: string;
    fullName: string;
    email: string;
  };
  tour: {
    id: string;
    title: string;
    destination: string;
  };
}

export interface AdminUserItem {
  id: string;
  fullName: string;
  email: string;
  role: "TRAVELER" | "AGENCY" | "ADMIN";
  status: "ACTIVE" | "SUSPENDED";
  createdAt: string;
  _count?: {
    bookings: number;
  };
}

export interface AdminAgencyItem {
  id: string;
  name: string;
  description?: string | null;
  phone?: string | null;
  email?: string | null;
  location?: string | null;
  createdAt: string;
  owner: {
    id: string;
    fullName: string;
    email: string;
    status: string;
  };
  _count: {
    tours: number;
  };
  totalBookings: number;
}

export interface AdminTourItem {
  id: string;
  title: string;
  slug: string;
  destination: string;
  category: string;
  price: number | string;
  durationDays: number;
  featured: boolean;
  createdAt: string;
  agency: {
    id: string;
    name: string;
    location?: string | null;
  };
  _count: {
    bookings: number;
    reviews: number;
  };
}

export interface AdminStatsResponse {
  kpis: AdminKPIs;
  recentBookings: AdminBookingItem[];
  recentUsers: AdminUserItem[];
}

export async function getAdminStats(): Promise<AdminStatsResponse> {
  return apiFetch<AdminStatsResponse>("/admin/stats");
}

export async function getAdminAgencies(): Promise<AdminAgencyItem[]> {
  return apiFetch<AdminAgencyItem[]>("/admin/agencies");
}

export async function getAdminUsers(): Promise<AdminUserItem[]> {
  return apiFetch<AdminUserItem[]>("/admin/users");
}

export async function updateUserStatus(
  userId: string,
  status: "ACTIVE" | "SUSPENDED",
): Promise<{ id: string; status: string }> {
  return apiFetch<{ id: string; status: string }>(`/admin/users/${userId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function getAdminTours(): Promise<AdminTourItem[]> {
  return apiFetch<AdminTourItem[]>("/admin/tours");
}

export async function toggleTourFeature(
  tourId: string,
): Promise<{ id: string; featured: boolean }> {
  return apiFetch<{ id: string; featured: boolean }>(`/admin/tours/${tourId}/feature`, {
    method: "PATCH",
  });
}

export async function deleteAdminTour(tourId: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/admin/tours/${tourId}`, {
    method: "DELETE",
  });
}
