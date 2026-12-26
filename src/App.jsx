import { useCallback, useEffect, useMemo, useState } from 'react'
import AddMovieForm from './components/AddMovieForm'
import Filter from './components/Filter'
import MovieList from './components/MovieList'
import { initialMovies } from './data/movies'

const STORAGE_KEY = 'reel-vault-movies'

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `movie-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

// Stored data can be stale or hand-edited: coerce every field to the shape the UI expects.
function normalizeMovie(raw, seenIds) {
  if (!raw || typeof raw !== 'object') return null

  const title = typeof raw.title === 'string' ? raw.title.trim() : ''
  const rating = typeof raw.rating === 'number' ? raw.rating : Number(raw.rating)
  if (!title || !Number.isFinite(rating)) return null

  let id = typeof raw.id === 'string' && raw.id ? raw.id : makeId()
  if (seenIds.has(id)) id = makeId()
  seenIds.add(id)

  return {
    id,
    title,
    description: typeof raw.description === 'string' ? raw.description.trim() : '',
    posterURL: typeof raw.posterURL === 'string' ? raw.posterURL.trim() : '',
    rating: Math.min(10, Math.max(0, Math.round(rating * 10) / 10)),
  }
}

function loadMovies() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) return initialMovies
    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) return initialMovies
    // An empty array is a valid collection (the user removed everything).
    const seenIds = new Set()
    return parsed.map((movie) => normalizeMovie(movie, seenIds)).filter(Boolean)
  } catch {
    return initialMovies
  }
}

export default function App() {
  // useState: the movie collection and the active filter values
  const [movies, setMovies] = useState(loadMovies)
  const [titleFilter, setTitleFilter] = useState('')
  const [ratingFilter, setRatingFilter] = useState(0)

  // useEffect: keep the collection across page reloads
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies))
    } catch {
      // Storage may be unavailable (private mode, quota); the app still works.
    }
  }, [movies])

  // useMemo: recompute only when movies or filters change
  const visibleMovies = useMemo(() => {
    const query = titleFilter.trim().toLowerCase()
    return movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(query) && movie.rating >= ratingFilter,
    )
  }, [movies, titleFilter, ratingFilter])

  // useCallback: stable handler references for child components
  const addMovie = useCallback((movie) => {
    setMovies((previous) => [movie, ...previous])
    // Clear active filters so the newly added movie is immediately visible.
    setTitleFilter('')
    setRatingFilter(0)
  }, [])

  const deleteMovie = useCallback((id) => {
    setMovies((previous) => previous.filter((movie) => movie.id !== id))
  }, [])

  const resetFilters = useCallback(() => {
    setTitleFilter('')
    setRatingFilter(0)
  }, [])

  const hasFilters = titleFilter.trim() !== '' || ratingFilter > 0

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <p className="eyebrow">Personal Collection</p>
          <h1>Reel Vault</h1>
          <p className="subtitle">
            Your favorite movies and TV shows, all in one place.
          </p>
          <p className="count-pill">
            Showing <strong>{visibleMovies.length}</strong> of {movies.length}
          </p>
        </div>
      </header>

      <main className="container">
        <AddMovieForm onAdd={addMovie} />

        <div className="section-heading">
          <h2>Collection</h2>
        </div>

        <Filter
          title={titleFilter}
          rating={ratingFilter}
          onTitleChange={setTitleFilter}
          onRatingChange={setRatingFilter}
          onReset={resetFilters}
        />

        <MovieList
          movies={visibleMovies}
          onDelete={deleteMovie}
          hasFilters={hasFilters}
        />
      </main>
    </div>
  )
}
