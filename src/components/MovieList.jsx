import MovieCard from './MovieCard'

export default function MovieList({ movies, onDelete, hasFilters }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p className="empty-icon">🎬</p>
        <h3>{hasFilters ? 'No matching titles' : 'Your collection is empty'}</h3>
        <p>
          {hasFilters
            ? 'Try a different title or a lower minimum rating.'
            : 'Add your first favorite movie or TV show above.'}
        </p>
      </div>
    )
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </div>
  )
}
