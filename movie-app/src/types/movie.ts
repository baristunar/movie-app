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

export interface MovieDetail {
  id: number;
  title: string;
  tagline: string;
  overview: string;
  posterPath: string;
  backdropPath: string;
  voteAverage: number;
  voteCount: number;
  releaseDate: string;
  runtime: number;
  status: string;
  adult: boolean;
  genres: { id: number; name: string }[];
}
