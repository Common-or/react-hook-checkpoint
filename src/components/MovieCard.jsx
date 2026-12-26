export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <img src={movie.posterURL} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p className="description">{movie.description}</p>
      <p className="rating">Rating: {movie.rating}/10</p>
    </article>
  )
}
