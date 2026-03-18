import { useQuery } from "@tanstack/react-query";
import {
  fetchMovieDetail,
  type IMovieDetailApiResponse,
} from "../services/movie";
import { STALE_TIMES } from "../constants";
import type { MovieDetail } from "../types/movie";

const selectMovieDetail = (data: IMovieDetailApiResponse): MovieDetail => ({
  id: data.id,
  title: data.title,
  tagline: data.tagline,
  overview: data.overview,
  posterPath: data.poster_path,
  backdropPath: data.backdrop_path,
  voteAverage: data.vote_average,
  voteCount: data.vote_count,
  releaseDate: data.release_date,
  runtime: data.runtime,
  status: data.status,
  adult: data.adult,
  genres: data.genres,
});

export const useGetMovieDetail = (id: number) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["movie", id],
    queryFn: ({ signal }) => fetchMovieDetail({ id, signal }),
    staleTime: STALE_TIMES.MODERATE,
    select: selectMovieDetail,
    enabled: !!id,
  });

  return { movie: data, isLoading, error };
};
