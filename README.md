# Movie App — React Hooks Checkpoint

A simple React app to list your favorite movies and TV shows, add new ones, and filter them.

- Live: https://react-hook-checkpoint-theta.vercel.app
- Repository: https://github.com/Common-or/react-hook-checkpoint

## Run locally

```bash
npm install
npm run dev
```

## Components

- `MovieCard` — shows a movie's title, description, poster and rating.
- `MovieList` — renders the list of movie cards.
- `Filter` — filter by title and minimum rating.
- `AddMovieForm` — form to add a new movie.

Each movie has: `id`, `title`, `description`, `posterURL`, `rating`.

## Hooks used

- `useState` — movie list, filter values and form fields.
- `useMemo` — filtered movie list.
