import type { Movie } from "../../types/movie";
import type { IMovieApiResponse } from "../../services/movie";

export const mockMovie: Movie = {
  id: 1,
  title: "Test Movie",
  overview: "A test movie overview",
  posterPath: "/test-poster.jpg",
  backdropPath: "/test-backdrop.jpg",
  releaseDate: "2024-03-15",
  voteAverage: 7.5,
  genreIds: [28, 12],
  adult: false,
};

export const mockMoviePage: IMovieApiResponse = {
  page: 1,
  total_pages: 3,
  total_results: 60,
  results: [
    {
      id: 1,
      adult: false,
      backdrop_path: "/test-backdrop.jpg",
      genre_ids: [28, 12],
      original_language: "en",
      original_title: "Test Movie",
      overview: "A test movie overview",
      popularity: 100,
      poster_path: "/test-poster.jpg",
      release_date: "2024-03-15",
      title: "Test Movie",
      video: false,
      vote_average: 7.5,
      vote_count: 1000,
    },
    {
      id: 2,
      adult: false,
      backdrop_path: "/test-backdrop-2.jpg",
      genre_ids: [35],
      original_language: "en",
      original_title: "Another Movie",
      overview: "Another test movie overview",
      popularity: 80,
      poster_path: "/test-poster-2.jpg",
      release_date: "2024-06-20",
      title: "Another Movie",
      video: false,
      vote_average: 6.8,
      vote_count: 500,
    },
  ],
};

export const mockMovieDetail = {
  id: 1,
  title: "Test Movie",
  original_title: "Test Movie",
  tagline: "A great test tagline",
  overview: "A detailed test movie overview",
  poster_path: "/test-poster.jpg",
  backdrop_path: "/test-backdrop.jpg",
  vote_average: 7.5,
  vote_count: 1000,
  release_date: "2024-03-15",
  runtime: 120,
  status: "Released",
  adult: false,
  genres: [
    { id: 28, name: "Action" },
    { id: 12, name: "Adventure" },
  ],
};

export const mockGenres = {
  genres: [
    { id: 28, name: "Action" },
    { id: 12, name: "Adventure" },
    { id: 35, name: "Comedy" },
  ],
};
