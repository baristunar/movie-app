import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import MovieList from "../features/movie-list";
import { createWrapper } from "./test-utils";
import { server } from "./mocks/server";
import { mockMoviePage } from "./mocks/data";

let capturedCallback: IntersectionObserverCallback | null = null;

beforeAll(() => {
  class MockIntersectionObserver {
    observe = vi.fn();
    disconnect = vi.fn();
    unobserve = vi.fn();
    constructor(
      cb: IntersectionObserverCallback,
      _?: IntersectionObserverInit,
    ) {
      capturedCallback = cb;
    }
  }
  globalThis.IntersectionObserver =
    MockIntersectionObserver as unknown as typeof IntersectionObserver;
});

describe("MovieList", () => {
  it("renders loading state initially", () => {
    render(<MovieList />, { wrapper: createWrapper() });
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("renders movie items after data loads", async () => {
    render(<MovieList />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText("Test Movie")).toBeInTheDocument();
    });

    expect(screen.getByText("Another Movie")).toBeInTheDocument();
  });

  it("renders search input", async () => {
    render(<MovieList />, { wrapper: createWrapper() });
    expect(screen.getByPlaceholderText("Search movies...")).toBeInTheDocument();
  });

  it("calls fetchNextPage when sentinel enters viewport", async () => {
    let discoverCallCount = 0;
    server.use(
      http.get("https://api.themoviedb.org/3/discover/movie", () => {
        discoverCallCount++;
        return HttpResponse.json(mockMoviePage);
      }),
    );

    render(<MovieList />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText("Test Movie")).toBeInTheDocument();
    });

    expect(discoverCallCount).toBe(1);

    act(() => {
      capturedCallback!(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    await waitFor(() => {
      expect(discoverCallCount).toBe(2);
    });
  });

  it("renders results from search handler (non-notfound query)", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<MovieList />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText("Test Movie")).toBeInTheDocument();
    });

    await user.type(screen.getByPlaceholderText("Search movies..."), "bat");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(600);
    });

    await waitFor(() => {
      expect(screen.getByText("Test Movie")).toBeInTheDocument();
    });

    vi.useRealTimers();
  });

  it("shows error state when API fails", async () => {
    server.use(
      http.get("https://api.themoviedb.org/3/discover/movie", () => {
        return HttpResponse.error();
      }),
    );

    render(<MovieList />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });

  it("shows empty state when search returns no results", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<MovieList />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText("Test Movie")).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText("Search movies...");
    await user.type(input, "notfound");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(600);
    });

    await waitFor(() => {
      expect(screen.getByText(/No movies found/i)).toBeInTheDocument();
    });

    vi.useRealTimers();
  });

  it("debounces search — does not fetch on every keystroke", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    let fetchCount = 0;

    server.use(
      http.get("https://api.themoviedb.org/3/search/movie", () => {
        fetchCount++;
        return HttpResponse.json(mockMoviePage);
      }),
    );

    render(<MovieList />, { wrapper: createWrapper() });

    await waitFor(() => screen.getByText("Test Movie"));

    const input = screen.getByPlaceholderText("Search movies...");
    await user.type(input, "inc");

    expect(fetchCount).toBe(0);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(600);
    });

    await waitFor(() => expect(fetchCount).toBe(1));

    vi.useRealTimers();
  });
});
