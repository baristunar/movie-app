import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchMovies } from "../services/movie";
import { STALE_TIMES } from "../constants";
import { selectInfiniteMovies } from "../utils";

export const useFetchInfiniteMovies = (query?: string) => {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["movies", query ?? ""],
    queryFn: ({ signal, pageParam }) =>
      fetchMovies({ signal, page: pageParam, query }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
    staleTime: STALE_TIMES.MODERATE,
    select: selectInfiniteMovies,
  });

  return {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};
