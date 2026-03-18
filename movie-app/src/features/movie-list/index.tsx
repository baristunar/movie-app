import { useEffect, useRef } from "react";
import MovieItem from "./movie-item";
import "./styles.css";
import { useFetchInfiniteMovies } from "../../hooks/useFetchInfiniteMovies";

const MovieList = () => {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFetchInfiniteMovies();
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

  if (isLoading) {
    return <div className="movie-list__loading">Loading...</div>;
  }

  if (error) {
    return <div className="movie-list__error">Error: {error.message}</div>;
  }

  return (
    <div className="movie-list">
      {data?.results.map((movie) => (
        <MovieItem key={movie.id} movie={movie} />
      ))}
      <div ref={sentinelRef} />
      {isFetchingNextPage && (
        <div className="movie-list__loading--more">Loading more...</div>
      )}
    </div>
  );
};

export default MovieList;
