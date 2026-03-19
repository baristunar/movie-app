import { Link } from "react-router-dom";
import { getMoviePoster, formatDate } from "../../../utils";
import { useGetGenres } from "../../../hooks/useGetGenres";
import type { Movie } from "../../../types/movie";

interface IMovieItemProps {
  movie: Movie;
}

const MovieItem: React.FC<IMovieItemProps> = ({ movie }) => {
  const { genreMap } = useGetGenres();
  const genres = movie.genreIds
    .map((id) => genreMap.get(id))
    .filter(Boolean)
    .join(", ");

  return (
    <Link to={`/movie/${movie.id}`} className="movie-item">
      <h2 className="movie-item__title">{movie.title}</h2>
      <img
        className="movie-item__img"
        src={getMoviePoster(movie.posterPath)}
        alt={movie.title}
        width={300}
        height={450}
      />
      <p className="movie-item__description">{movie.overview}</p>
      <p className="movie-item__release-date">
        <span className="movie-item__release-date-label">Release Date:</span>{" "}
        {formatDate(movie.releaseDate)}
      </p>
      <p className="movie-item__rating">
        <span className="movie-item__rating-label">Rating:</span>{" "}
        {movie.voteAverage}/10
      </p>
      {genres && (
        <p className="movie-item__genre">
          <span className="movie-item__genre-label">Genre:</span> {genres}
        </p>
      )}
    </Link>
  );
};

export default MovieItem;
