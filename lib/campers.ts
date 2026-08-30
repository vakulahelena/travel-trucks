import {
  BookingRequest,
  BookingResponse,
  CamperDetails,
  CamperFilter,
  CampersResponse,
  FiltersResponse,
  Review,
} from "@/types/camper";

import { api } from "./api";

const CAMPERS_PER_PAGE = 4;

export const getCampers = async (
  page: number,
  filters: CamperFilter = {},
): Promise<CampersResponse> => {
  const { data } = await api.get<CampersResponse>("/campers", {
    params: {
      page,
      perPage: CAMPERS_PER_PAGE,
      ...filters,
    },
  });
  return data;
};

export const getFilters = async (): Promise<FiltersResponse> => {
  const { data } = await api.get<FiltersResponse>("/campers/filters");
  return data;
};

export const getCamperById = async (
  camperId: string,
): Promise<CamperDetails> => {
  const { data } = await api.get<CamperDetails>(`/campers/${camperId}`);
  return data;
};

export const getCamperReviews = async (camperId: string): Promise<Review[]> => {
  const { data } = await api.get<Review[]>(`/campers/${camperId}/reviews`);
  return data;
};

export const createBooking = async (
  camperId: string,
  bookingData: BookingRequest,
): Promise<BookingResponse> => {
  const { data } = await api.post<BookingResponse>(
    `/campers/${camperId}/booking-requests`,
    bookingData,
  );
  return data;
};
