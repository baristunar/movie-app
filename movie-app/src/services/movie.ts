import axiosInstance from "./client";
import { API_URLS } from "./api-urls";

interface IMovieDetail {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface IMovieApiResponse {
  page: number;
  total_pages: number;
  total_results: number;
  results: IMovieDetail[];
}

export const fetchMovies = async ({
  signal,
  page = 1,
}: {
  signal?: AbortSignal;
  page?: number;
}): Promise<IMovieApiResponse> => {
  try {
    const response = await axiosInstance.get(API_URLS.movies, {
      signal,
      params: { page },
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "An unknown error occurred",
    );
  }
};
