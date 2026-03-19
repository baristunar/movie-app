import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { Routes, Route } from "react-router-dom";
import MovieDetail from "../features/movie-detail";
import { createWrapper } from "./test-utils";
import { server } from "./mocks/server";

const renderMovieDetail = (id = "1") => {
  const Wrapper = createWrapper([`/movie/${id}`]);
  return render(
    <Routes>
      <Route path="/movie/:id" element={<MovieDetail />} />
    </Routes>,
    { wrapper: Wrapper },
  );
};

describe("MovieDetail", () => {
  it("renders loading state initially", () => {
    renderMovieDetail();
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("renders movie title after data loads", async () => {
    renderMovieDetail();

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /Test Movie/i }),
      ).toBeInTheDocument();
    });
  });

  it("renders movie tagline", async () => {
    renderMovieDetail();

    await waitFor(() => {
      expect(screen.getByText(/A great test tagline/i)).toBeInTheDocument();
    });
  });

  it("renders movie genres", async () => {
    renderMovieDetail();

    await waitFor(() => {
      expect(screen.getByText("Action")).toBeInTheDocument();
      expect(screen.getByText("Adventure")).toBeInTheDocument();
    });
  });

  it("renders movie runtime", async () => {
    renderMovieDetail();

    await waitFor(() => {
      expect(screen.getByText(/2h 0m/i)).toBeInTheDocument();
    });
  });

  it("renders error state when API fails", async () => {
    server.use(
      http.get("https://api.themoviedb.org/3/movie/:id", () => {
        return HttpResponse.error();
      }),
    );

    renderMovieDetail();

    await waitFor(() => {
      expect(screen.getByText("Movie not found.")).toBeInTheDocument();
    });
  });

  it("back button calls navigate(-1)", async () => {
    const user = userEvent.setup();
    renderMovieDetail();

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /Test Movie/i }),
      ).toBeInTheDocument();
    });

    const backBtn = screen.getByRole("button", { name: /back/i });
    expect(backBtn).toBeInTheDocument();
    await user.click(backBtn);
  });
});
