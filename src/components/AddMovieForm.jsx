import { useState } from 'react'

const emptyForm = { title: '', description: '', posterURL: '', rating: '' }

function isValidPosterURL(value) {
  if (!value) return true
  if (value.startsWith('data:image/')) return true
  try {
    const { protocol } = new URL(value)
    return protocol === 'http:' || protocol === 'https:'
  } catch {
    return false
  }
}

export default function AddMovieForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState(null) // { field, message }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    if (error) setError(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const title = form.title.trim()
    if (!title) {
      setError({ field: 'title', message: 'Please enter a title.' })
      return
    }

    const rating = Number(form.rating)
    if (form.rating.trim() === '' || Number.isNaN(rating) || rating < 0 || rating > 10) {
      setError({ field: 'rating', message: 'Rating must be a number between 0 and 10.' })
      return
    }

    const posterURL = form.posterURL.trim()
    if (!isValidPosterURL(posterURL)) {
      setError({ field: 'posterURL', message: 'Poster URL must start with http:// or https://.' })
      return
    }

    onAdd({
      id: globalThis.crypto?.randomUUID?.() ?? `movie-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title,
      description: form.description.trim() || 'No description added yet.',
      posterURL,
      rating: Math.round(rating * 10) / 10,
    })

    setForm(emptyForm)
  }

  const errorProps = (field) => ({
    'aria-invalid': error?.field === field || undefined,
    'aria-describedby': error?.field === field ? 'movie-form-error' : undefined,
  })

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h2>Add a movie or show</h2>
        <p>Fill in the details to add it to your collection.</p>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="movie-title">Title *</label>
          <input
            id="movie-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Arrival"
            required
            {...errorProps('title')}
          />
        </div>

        <div className="form-field">
          <label htmlFor="movie-rating">Rating (0–10) *</label>
          <input
            id="movie-rating"
            name="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={form.rating}
            onChange={handleChange}
            placeholder="e.g. 8.5"
            required
            {...errorProps('rating')}
          />
        </div>

        <div className="form-field form-field-wide">
          <label htmlFor="movie-description">Description</label>
          <textarea
            id="movie-description"
            name="description"
            rows="2"
            value={form.description}
            onChange={handleChange}
            placeholder="What makes it one of your favorites?"
          />
        </div>

        <div className="form-field form-field-wide">
          <label htmlFor="movie-poster">Poster URL</label>
          <input
            id="movie-poster"
            name="posterURL"
            type="url"
            value={form.posterURL}
            onChange={handleChange}
            placeholder="https://…  (optional)"
            {...errorProps('posterURL')}
          />
        </div>
      </div>

      {error && (
        <p className="form-error" id="movie-form-error" role="alert">
          {error.message}
        </p>
      )}

      <button type="submit" className="submit-button">+ Add to collection</button>
    </form>
  )
}
