import { useMemo, useState } from 'react'
import AddMovieForm from './components/AddMovieForm'
import Filter from './components/Filter'
import MovieList from './components/MovieList'
import initialMovies from './movies'

export default function App() {
  const [movies, setMovies] = useState(initialMovies)
  const [title, setTitle] = useState('')
  const [minRating, setMinRating] = useState(0)

  const filteredMovies = useMemo(() => {
    return movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(title.toLowerCase()) &&
        movie.rating >= minRating,
    )
  }, [movies, title, minRating])

  function addMovie(movie) {
    setMovies([movie, ...movies])
  }

  return (
    <div className="app">
      <h1>My Favorite Movies</h1>

      <AddMovieForm onAdd={addMovie} />

      <h2>Movies ({filteredMovies.length})</h2>

      <Filter
        title={title}
        minRating={minRating}
        onTitleChange={setTitle}
        onMinRatingChange={setMinRating}
      />

      <MovieList movies={filteredMovies} />
    </div>
  )
}
