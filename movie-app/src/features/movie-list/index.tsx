import { useEffect, useRef, useState } from "react";
import MovieItem from "./movie-item";
import "./styles.css";
import { useFetchInfiniteMovies } from "../../hooks/useFetchInfiniteMovies";
import { useDebounce } from "../../hooks/useDebounce";

const MovieList = () => {
  const [searchInput, setSearchInput] = useState("");
  const debouncedQuery = useDebounce(searchInput, 500);
  const query =
    debouncedQuery.trim().length >= 2 ? debouncedQuery.trim() : undefined;

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFetchInfiniteMovies(query);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        console.log("IntersectionObserver entries:", entries);
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <div className="movie-list__wrapper">
      <div className="movie-list__search">
        <input
          className="movie-list__search-input"
          type="search"
          placeholder="Search movies..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="movie-list__loading">Loading...</div>
      ) : error ? (
        <div className="movie-list__error">Error: {error.message}</div>
      ) : (
        <div className="movie-list">
          {data?.results.length === 0 && (
            <p className="movie-list__empty">
              No movies found for "{debouncedQuery}".
            </p>
          )}
          {data?.results.map((movie) => (
            <MovieItem key={movie.id} movie={movie} />
          ))}
          <div ref={sentinelRef} />
          {isFetchingNextPage && (
            <div className="movie-list__loading--more">Loading more...</div>
          )}
        </div>
      )}
    </div>
  );
};

export default MovieList;
