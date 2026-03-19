import axiosInstance from "./client";
import { API_URLS } from "./api-urls";

export interface IGenre {
  id: number;
  name: string;
}

export interface IGenreListApiResponse {
  genres: IGenre[];
}

export const fetchGenres = async ({
  signal,
}: {
  signal?: AbortSignal;
}): Promise<IGenreListApiResponse> => {
  try {
    const response = await axiosInstance.get(API_URLS.genres, { signal });
    return response.data;
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "An unknown error occurred",
    );
  }
};

export interface IMovieDetailApiResponse {
  id: number;
  title: string;
  original_title: string;
  tagline: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  vote_count: number;
  release_date: string;
  runtime: number;
  status: string;
  adult: boolean;
  genres: { id: number; name: string }[];
}

export const fetchMovieDetail = async ({
  id,
  signal,
}: {
  id: number;
  signal?: AbortSignal;
}): Promise<IMovieDetailApiResponse> => {
  try {
    const response = await axiosInstance.get(API_URLS.movieDetail(id), {
      signal,
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "An unknown error occurred",
    );
  }
};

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
  query,
}: {
  signal?: AbortSignal;
  page?: number;
  query?: string;
}): Promise<IMovieApiResponse> => {
  try {
    const url = query ? API_URLS.movieSearch : API_URLS.movies;
    const params = query ? { page, query } : { page };
    const response = await axiosInstance.get(url, { signal, params });

    return response.data;
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "An unknown error occurred",
    );
  }
};
