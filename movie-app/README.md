# Movie App

A modern movie browsing application built with React 19, TypeScript, and TanStack Query. Browse popular movies with infinite scroll, search films in real-time, and view detailed information for each title.

## Features

- **Infinite Scroll** — Automatically fetches the next page as you scroll, powered by `IntersectionObserver`
- **Real-time Search** — Debounced search input hitting TMDB's search API
- **Movie Detail Page** — Backdrop hero, poster, genres, runtime, rating, overview
- **Error Boundary** — Layered error isolation at route and app level
- **Type-safe** — Fully typed with TypeScript throughout

## Tech Stack

| Tool              | Purpose                                    |
| ----------------- | ------------------------------------------ |
| React 19          | UI framework                               |
| TypeScript        | Type safety                                |
| Vite              | Build tool                                 |
| TanStack Query v5 | Server state, caching, infinite pagination |
| Axios             | HTTP client                                |
| React Router v7   | Client-side routing                        |

## Getting Started

### Prerequisites

- Node.js 18+
- A [TMDB API](https://www.themoviedb.org/settings/api) account for the access token

### Setup

1. Clone the repository and install dependencies:

```bash
yarn install
```

2. Create a `.env` file in the project root:

```env
VITE_APP_BASE_URL=https://api.themoviedb.org/3/
VITE_APP_ACCESS_TOKEN=your_tmdb_bearer_token
```

3. Start the development server:

```bash
yarn dev
```

### Commands

```bash
yarn dev            # Development server
yarn build          # Production build
yarn preview        # Preview production build
yarn lint           # ESLint
yarn test           # Run tests in watch mode
yarn test:run       # Run tests once
yarn test:coverage  # Run tests with coverage report
```

## Project Structure

```
src/
├── __tests__/
│   ├── mocks/               # MSW handlers, server, fixture data
│   ├── setup.ts             # jest-dom + MSW lifecycle
│   ├── test-utils.tsx       # createWrapper (QueryClient + MemoryRouter)
│   ├── utils.test.ts
│   ├── useDebounce.test.ts
│   ├── services.test.ts
│   ├── ErrorBoundary.test.tsx
│   ├── MovieList.test.tsx
│   └── MovieDetail.test.tsx
├── components/
│   ├── layout/              # App shell (Header + Outlet)
│   ├── ErrorBoundary.tsx
│   └── fallbacks/           # AppErrorFallback, PageErrorFallback
├── features/
│   ├── movie-list/          # Infinite scroll movie grid + search
│   └── movie-detail/        # Movie detail page
├── hooks/
│   ├── useDebounce.ts
│   ├── useFetchInfiniteMovies.tsx
│   ├── useGetGenres.tsx
│   ├── useGetMovies.tsx
│   └── useGetMovieDetail.tsx
├── services/
│   ├── client.ts            # Axios instance
│   ├── api-urls.ts          # API endpoint constants
│   └── movie.ts             # Fetch functions & response types
├── types/
│   └── movie.ts             # Domain types (Movie, MovieDetail)
├── utils/
│   └── index.ts             # Shared helpers (formatDate, getMoviePoster, …)
└── providers/
    └── QueryProvider.tsx
```

## Testing

**33 tests across 6 suites — 100% statement & line coverage**

| Suite                    | Type        | Tests |
| ------------------------ | ----------- | ----- |
| `utils.test.ts`          | Unit        | 7     |
| `useDebounce.test.ts`    | Unit        | 4     |
| `services.test.ts`       | Unit        | 3     |
| `ErrorBoundary.test.tsx` | Unit        | 4     |
| `MovieList.test.tsx`     | Integration | 8     |
| `MovieDetail.test.tsx`   | Integration | 7     |

Test stack: **Vitest** + **Testing Library** + **MSW v2** (API mocking)

## Architecture Notes

- **Server state** is managed entirely by TanStack Query — no external state management library
- **Infinite scroll** uses `IntersectionObserver` to trigger `fetchNextPage` when the sentinel element enters the viewport
- **Search** uses a `useDebounce` hook (500ms) and switches between `discover/movie` and `search/movie` endpoints automatically
- **Error handling** is layered: route-level `ErrorBoundary` isolates page failures, global boundary in `main.tsx` is the last resort
- **Data transformation** (`select`) happens in hooks, keeping components free of API response shapes
- **Genre names** are fetched once with `staleTime: Infinity` and stored in a `Map<id, name>` for O(1) lookup
