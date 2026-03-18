export interface Movie {
  id: number;
  backdropPath: string;
  title: string;
  posterPath: string;
  voteAverage: number;
  releaseDate: string;
  overview: string;
  genreIds: number[];
  adult: boolean;
}
