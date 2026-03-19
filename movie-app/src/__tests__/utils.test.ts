import { describe, it, expect } from "vitest";
import {
  getMoviePoster,
  getMovieBackdrop,
  formatDate,
  selectInfiniteMovies,
} from "../utils";
import type { IMovieApiResponse } from "../services/movie";
import type { InfiniteData } from "@tanstack/react-query";

describe("getMoviePoster", () => {
  it("prepends the w300 base URL", () => {
    expect(getMoviePoster("/abc.jpg")).toBe(
      "https://image.tmdb.org/t/p/w300/abc.jpg",
    );
  });

  it("handles paths without leading slash", () => {
    expect(getMoviePoster("abc.jpg")).toBe(
      "https://image.tmdb.org/t/p/w300abc.jpg",
    );
  });
});

describe("getMovieBackdrop", () => {
  it("prepends the w1280 base URL", () => {
    expect(getMovieBackdrop("/backdrop.jpg")).toBe(
      "https://image.tmdb.org/t/p/w1280/backdrop.jpg",
    );
  });
});

describe("formatDate", () => {
  it("formats ISO date string to human readable", () => {
    expect(formatDate("2024-03-15")).toBe("March 15, 2024");
  });

  it("returns empty string for empty input", () => {
    expect(formatDate("")).toBe("");
  });
});

describe("selectInfiniteMovies", () => {
  const page: IMovieApiResponse = {
    page: 1,
    total_pages: 2,
    total_results: 4,
    results: [
      {
        id: 1,
        adult: false,
        backdrop_path: "/backdrop1.jpg",
        genre_ids: [28],
        original_language: "en",
        original_title: "Movie One",
        overview: "Overview one",
        popularity: 100,
        poster_path: "/poster1.jpg",
        release_date: "2024-01-01",
        title: "Movie One",
        video: false,
        vote_average: 8.0,
        vote_count: 200,
      },
    ],
  };

  it("flattens pages into a single results array", () => {
    const infiniteData: InfiniteData<IMovieApiResponse> = {
      pages: [page, { ...page, page: 2 }],
      pageParams: [1, 2],
    };

    const result = selectInfiniteMovies(infiniteData);
    expect(result.results).toHaveLength(2);
  });

  it("maps API fields to domain Movie type", () => {
    const infiniteData: InfiniteData<IMovieApiResponse> = {
      pages: [page],
      pageParams: [1],
    };

    const result = selectInfiniteMovies(infiniteData);
    const movie = result.results[0];

    expect(movie.id).toBe(1);
    expect(movie.title).toBe("Movie One");
    expect(movie.posterPath).toBe("/poster1.jpg");
    expect(movie.backdropPath).toBe("/backdrop1.jpg");
    expect(movie.genreIds).toEqual([28]);
    expect(movie.voteAverage).toBe(8.0);
    expect(movie.releaseDate).toBe("2024-01-01");
  });
});
