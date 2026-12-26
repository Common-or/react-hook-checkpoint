# Reel Vault — React Hooks Movie App

A small React app for collecting your favorite movies and TV shows, built around React hooks.

- **Live:** https://react-hook-checkpoint-theta.vercel.app
- **Source:** https://github.com/Common-or/react-hook-checkpoint

## Run

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Features

- **MovieCard** — displays a movie's `title`, `description`, `posterURL`, and `rating`, with a fallback placeholder if a poster fails to load.
- **MovieList** — renders the collection as a responsive grid plus an empty state.
- **Filter** — filter by title (case-insensitive substring) and minimum rating (0–9.5+), with a Reset button.
- **AddMovieForm** — add a new movie with all four attributes and basic validation.
- Movies are persisted in `localStorage`, and each card can be removed.

## Hooks used

| Hook | Where | Purpose |
| --- | --- | --- |
| `useState` | `App`, `AddMovieForm`, `MovieCard` | Movies, filter values, form fields, image load state |
| `useMemo` | `App` | Derive the filtered movie list |
| `useEffect` | `App` | Save movies to `localStorage` |
| `useCallback` | `App` | Stable add / delete / reset handlers |
