import { useQuery } from "@tanstack/react-query";
import { fetchGenres } from "../services/movie";
import { STALE_TIMES } from "../constants";
import type { IGenre } from "../services/movie";

export const useGetGenres = () => {
  const { data } = useQuery({
    queryKey: ["genres"],
    queryFn: ({ signal }) => fetchGenres({ signal }),
    staleTime: STALE_TIMES.STATIC,
    select: (data): Map<number, string> =>
      new Map(data.genres.map((genre: IGenre) => [genre.id, genre.name])),
  });

  return { genreMap: data ?? new Map<number, string>() };
};
