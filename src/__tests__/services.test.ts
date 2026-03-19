import { vi, describe, it, expect } from "vitest";
import { fetchGenres, fetchMovies, fetchMovieDetail } from "../services/movie";

vi.mock("../services/client", () => ({
  default: {
    get: vi.fn(),
  },
}));

import axiosInstance from "../services/client";

describe("fetchGenres", () => {
  it('throws "An unknown error occurred" when a non-Error is thrown', async () => {
    vi.mocked(axiosInstance.get).mockRejectedValueOnce("string error");
    await expect(fetchGenres({})).rejects.toThrow("An unknown error occurred");
  });
});

describe("fetchMovies", () => {
  it('throws "An unknown error occurred" when a non-Error is thrown', async () => {
    vi.mocked(axiosInstance.get).mockRejectedValueOnce(42);
    await expect(fetchMovies({})).rejects.toThrow("An unknown error occurred");
  });
});

describe("fetchMovieDetail", () => {
  it('throws "An unknown error occurred" when a non-Error is thrown', async () => {
    vi.mocked(axiosInstance.get).mockRejectedValueOnce(null);
    await expect(fetchMovieDetail({ id: 1 })).rejects.toThrow(
      "An unknown error occurred",
    );
  });
});
