import { QueryProvider } from "./providers/QueryProvider";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import MovieList from "./features/movie-list";

import "./App.css";

function App() {
  return (
    <QueryProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MovieList />} />
        </Route>
      </Routes>
    </QueryProvider>
  );
}

export default App;
