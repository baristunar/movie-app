import type { InfiniteData } from "@tanstack/react-query";
import type { IMovieApiResponse } from "../services/movie";
import type { Movie } from "../types/movie";

export const selectInfiniteMovies = (
  data: InfiniteData<IMovieApiResponse>,
): { results: Movie[] } => {
  return {
    results: data.pages.flatMap((page) =>
      page.results.map((movie) => ({
        id: movie.id,
        title: movie.original_title,
        genreIds: movie.genre_ids,
        releaseDate: movie.release_date,
        voteAverage: movie.vote_average,
        overview: movie.overview,
        posterPath: movie.poster_path,
        backdropPath: movie.backdrop_path,
        adult: movie.adult,
      })),
    ),
  };
};

export const getMoviePoster = (posterPath: string) => {
  const baseUrl = "https://image.tmdb.org/t/p/w300";
  return `${baseUrl}${posterPath}`;
};
