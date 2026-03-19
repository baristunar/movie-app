export const API_URLS = {
  movies: "discover/movie",
  movieSearch: "search/movie",
  movieDetail: (id: number) => `movie/${id}`,
  genres: "genre/movie/list",
};
