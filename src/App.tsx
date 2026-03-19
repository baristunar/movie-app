import { QueryProvider } from "./providers/QueryProvider";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import MovieList from "./features/movie-list";
import MovieDetail from "./features/movie-detail";
import ErrorBoundary from "./components/ErrorBoundary";
import PageErrorFallback from "./components/fallbacks/PageErrorFallback";

import "./App.css";

function App() {
  return (
    <QueryProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <ErrorBoundary fallback={<PageErrorFallback />}>
                <MovieList />
              </ErrorBoundary>
            }
          />
          <Route
            path="movie/:id"
            element={
              <ErrorBoundary fallback={<PageErrorFallback />}>
                <MovieDetail />
              </ErrorBoundary>
            }
          />
        </Route>
      </Routes>
    </QueryProvider>
  );
}

export default App;
