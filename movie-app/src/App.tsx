import { QueryProvider } from "./providers/QueryProvider";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import MovieList from "./features/movie-list";
import MovieDetail from "./features/movie-detail";

import "./App.css";

function App() {
  return (
    <QueryProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MovieList />} />
          <Route path="movie/:id" element={<MovieDetail />} />
        </Route>
      </Routes>
    </QueryProvider>
  );
}

export default App;
