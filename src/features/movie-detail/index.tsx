import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetMovieDetail } from "../../hooks/useGetMovieDetail";
import { getMoviePoster, getMovieBackdrop } from "../../utils";
import "./styles.css";

type CSSPropertiesWithVars = React.CSSProperties &
  Record<`--${string}`, string>;

const MovieDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { movie, isLoading, error } = useGetMovieDetail(Number(id));

  if (isLoading) {
    return <div className="movie-detail__loading">Loading...</div>;
  }

  if (error || !movie) {
    return <div className="movie-detail__error">Movie not found.</div>;
  }

  const releaseYear = movie.releaseDate?.split("-")[0];

  return (
    <div className="movie-detail">
      {movie.backdropPath && (
        <div
          className="movie-detail__backdrop"
          style={
            {
              "--backdrop-url": `url(${getMovieBackdrop(movie.backdropPath)})`,
            } as CSSPropertiesWithVars
          }
        >
          <div className="movie-detail__backdrop-overlay" />
        </div>
      )}

      <div className="movie-detail__content">
        <button className="movie-detail__back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="movie-detail__body">
          <img
            className="movie-detail__poster"
            src={getMoviePoster(movie.posterPath)}
            alt={movie.title}
            width={300}
            height={450}
          />

          <div className="movie-detail__info">
            <h1 className="movie-detail__title">
              {movie.title}
              {releaseYear && (
                <span className="movie-detail__year"> ({releaseYear})</span>
              )}
            </h1>

            {movie.tagline && (
              <p className="movie-detail__tagline">"{movie.tagline}"</p>
            )}

            <div className="movie-detail__meta">
              <span className="movie-detail__rating">
                ⭐ {movie.voteAverage.toFixed(1)}/10
                <span className="movie-detail__vote-count">
                  ({movie.voteCount.toLocaleString()} votes)
                </span>
              </span>
              {movie.runtime > 0 && (
                <span className="movie-detail__runtime">
                  🕐 {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </span>
              )}
              <span className="movie-detail__status">{movie.status}</span>
            </div>

            {movie.genres.length > 0 && (
              <div className="movie-detail__genres">
                {movie.genres.map((genre) => (
                  <span key={genre.id} className="movie-detail__genre-tag">
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {movie.overview && (
              <div className="movie-detail__overview">
                <h2 className="movie-detail__overview-title">Overview</h2>
                <p className="movie-detail__overview-text">{movie.overview}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
