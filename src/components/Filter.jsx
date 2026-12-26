const RATING_OPTIONS = [0, 6, 7, 8, 8.5, 9, 9.5]

export default function Filter({ title, rating, onTitleChange, onRatingChange, onReset }) {
  return (
    <section className="filter-bar" aria-label="Filter movies">
      <div className="filter-field filter-title">
        <label htmlFor="filter-title">Title</label>
        <input
          id="filter-title"
          type="search"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Search by title…"
        />
      </div>

      <div className="filter-field filter-rate">
        <label htmlFor="filter-rating">Minimum rating</label>
        <select
          id="filter-rating"
          value={rating}
          onChange={(event) => onRatingChange(Number(event.target.value))}
        >
          {RATING_OPTIONS.map((value) => (
            <option key={value} value={value}>
              {value === 0 ? 'All ratings' : `${value.toFixed(1)}+`}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="reset-button"
        onClick={onReset}
        disabled={!title && rating === 0}
      >
        Reset
      </button>
    </section>
  )
}
