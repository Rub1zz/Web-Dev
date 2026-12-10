# 🎬 Movie Watchlist

**CS1080 Final Project**: Micheal Hudson (solo project)

A simple website for keeping track of movies you want to watch. You can browse a list of popular movies, search and filter them by genre, add them to your watchlist, add your own movies through a form, and mark movies as watched. Everything is saved in your browser with localStorage.

**Live site:** _add your GitHub Pages link here_

## Pages
- **Home (`index.html`)**: intro plus live stats (total, to watch, watched)
- **Browse (`browse.html`)**: movie cards with search and genre filter
- **My Watchlist (`watchlist.html`)**: add-a-movie form and the saved list
- https://rub1zz.github.io/Web-Dev/movie-watchlist/watchlist.html

## How course concepts are demonstrated

| Concept | Where |
|---|---|
| Semantic HTML | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` on every page |
| External CSS | `css/style.css` |
| Flexbox | header/nav, stats row, movie grid, two-column watchlist layout |
| Media queries | `@media (max-width: 700px)` stacks layouts on small screens |
| Functions, arrays, objects, loops, conditionals | all JS files (e.g. `renderMovies`, `validateForm`, `showStats`) |
| Event handling | clicks, `input`, `change`, and `submit` listeners |
| DOM manipulation | cards and list items are created/removed with JavaScript |
| Form validation | `watchlist.js`: required fields, year range, duplicate check, `preventDefault`, error messages |
| JSON | movie data in `js/data.js` is parsed with `JSON.parse`; watchlist saved with `JSON.stringify` |
| localStorage | watchlist and theme choice persist between visits |
| Navigation | same nav bar on all 3 pages, current page highlighted |

## Bonus features
**External API**: The Browse page searches TV shows live from the free [TVmaze API](https://www.tvmaze.com/api) using `fetch` with `async/await` (`js/api.js`). Results can be added to the watchlist, and errors such as no internet connection are handled with `try/catch`.

**Animations and dark mode**
- Light/dark theme toggle, remembered with localStorage
- Cards and list items fade in with a CSS `@keyframes` animation
- Hover lift effects on cards and buttons
- Animations turn off automatically for users with "reduce motion" enabled (`prefers-reduced-motion`)

**Accessibility**
- "Skip to main content" link for keyboard users
- Visible focus outlines (`:focus-visible`), and everything is usable with the keyboard alone
- `aria-current="page"` on the active nav link and `aria-pressed` on the theme toggle
- Form errors use `aria-invalid`, `aria-describedby` and `role="alert"`, and focus moves to the first bad field
- `aria-live` regions announce status messages
- Every input has a `<label>`
