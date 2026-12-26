import { useState } from 'react'

export default function MovieCard({ movie, onDelete }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        {movie.posterURL && !imageFailed ? (
          <img
            className="poster"
            src={movie.posterURL}
            alt={`${movie.title} poster`}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            className="poster poster-fallback"
            role="img"
            aria-label={`${movie.title} poster placeholder`}
          >
            <span>{movie.title}</span>
          </div>
        )}
        <span className="rating-badge" aria-label={`Rating ${movie.rating} out of 10`}>
          ★ {movie.rating.toFixed(1)}
        </span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{movie.title}</h3>
        <p className="card-description">{movie.description}</p>
      </div>

      {onDelete && (
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(movie.id)}
          aria-label={`Remove ${movie.title}`}
          title="Remove movie"
        >
          ×
        </button>
      )}
    </article>
  )
}
