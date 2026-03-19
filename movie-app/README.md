# Movie App

A modern movie browsing application built with React 19, TypeScript, and TanStack Query. Browse popular movies with infinite scroll and view detailed information for each film.

## Features

- **Movie List** — Infinite scroll powered by TanStack Query's `useInfiniteQuery`
- **Movie Detail** — Full detail page with backdrop, genres, runtime, rating, and overview
- **Error Boundary** — Layered error handling at route and app level
- **Type-safe** — Fully typed with TypeScript throughout

## Tech Stack

| Tool              | Purpose                |
| ----------------- | ---------------------- |
| React 19          | UI framework           |
| TypeScript        | Type safety            |
| Vite              | Build tool             |
| TanStack Query v5 | Server state & caching |
| Axios             | HTTP client            |
| React Router v7   | Client-side routing    |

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

### Other Commands

```bash
yarn build # Production build
yarn preview # Preview production build
yarn lint # ESLint
```

## Project Structure

```
src/
├── components/
│ ├── layout/ # App shell (Header + Outlet)
│ ├── ErrorBoundary.tsx
│ └── fallbacks/ # AppErrorFallback, PageErrorFallback
├── features/
│ ├── movie-list/ # Infinite scroll movie grid
│ └── movie-detail/ # Movie detail page
├── hooks/
│ ├── useFetchInfiniteMovies.tsx
│ ├── useGetMovies.tsx
│ └── useGetMovieDetail.tsx
├── services/
│ ├── client.ts # Axios instance
│ ├── api-urls.ts # API endpoint constants
│ └── movie.ts # Fetch functions & response types
├── types/
│ └── movie.ts # Domain types (Movie, MovieDetail)
├── utils/
│ └── index.ts # Shared helpers (formatDate, getMoviePoster, etc.)
└── providers/
└── QueryProvider.tsx
```

## Architecture Notes

- **Server state** is managed entirely by TanStack Query — no external state management library
- **Infinite scroll** uses `IntersectionObserver` to trigger `fetchNextPage` when the sentinel element enters the viewport
- **Error handling** is layered: route-level `ErrorBoundary` isolates page failures, global boundary in `main.tsx` is the last resort
- **Data transformation** (`select`) happens in hooks, keeping components free of API response shapes
