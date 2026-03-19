import { http, HttpResponse } from "msw";
import { mockMoviePage, mockMovieDetail, mockGenres } from "./data";

const BASE_URL = "https://api.themoviedb.org/3";

export const handlers = [
  http.get(`${BASE_URL}/discover/movie`, () => {
    return HttpResponse.json(mockMoviePage);
  }),

  http.get(`${BASE_URL}/search/movie`, ({ request }) => {
    const url = new URL(request.url);
    const query = url.searchParams.get("query") ?? "";
    if (query === "notfound") {
      return HttpResponse.json({
        page: 1,
        total_pages: 0,
        total_results: 0,
        results: [],
      });
    }
    return HttpResponse.json(mockMoviePage);
  }),

  http.get(`${BASE_URL}/movie/:id`, () => {
    return HttpResponse.json(mockMovieDetail);
  }),

  http.get(`${BASE_URL}/genre/movie/list`, () => {
    return HttpResponse.json(mockGenres);
  }),
];
