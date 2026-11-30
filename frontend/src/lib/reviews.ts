import { apiFetch } from "./api";

export interface ReviewUser {
  id: string;
  fullName: string;
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  tourId: string;
  userId: string;
  createdAt: string;
  user: ReviewUser;
}

export interface CreateReviewResponse {
  review: Review;
  tourStats: {
    rating: number;
    reviewCount: number;
  };
}

export async function getTourReviews(tourIdOrSlug: string): Promise<Review[]> {
  return apiFetch<Review[]>(`/tours/${tourIdOrSlug}/reviews`);
}

export async function submitTourReview(
  tourIdOrSlug: string,
  rating: number,
  comment: string,
): Promise<CreateReviewResponse> {
  return apiFetch<CreateReviewResponse>(`/tours/${tourIdOrSlug}/reviews`, {
    method: "POST",
    body: JSON.stringify({ rating, comment }),
  });
}
