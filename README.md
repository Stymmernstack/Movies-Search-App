# OMDB Movie Search (React + Vite + Tailwind)

A full‑featured movie search app using the **OMDB API**. Users can search, paginate, view detailed info, filter by type via the API (no `array.filter`), and manage favorites in `localStorage`.

## Features
- 🔎 Search movies/series/episodes via OMDB
- 🧭 React Router pages: Search, Details, Favorites
- 🧰 API service layer with error handling
- 📑 Pagination (OMDB `page` param)
- 🎛️ Type filter using OMDB `type` query (no front-end `.filter`)
- ⭐ Favorites persisted to `localStorage`
- 🖼️ Clean UI with Tailwind CSS

## Tech Stack
- React 18, React Router 6
- Vite
- Tailwind CSS

## Getting Started
1. **Install deps**
   ```bash
   npm install
   ```
2. **Environment variables**
   - Copy `.env.example` to `.env` and set your OMDB key:
     ```bash
     VITE_OMDB_API_KEY=YOUR_OMDB_API_KEY
     VITE_OMDB_BASE_URL=https://www.omdbapi.com/
     ```
3. **Run dev server**
   ```bash
   npm run dev
   ```
4. Open the URL shown in terminal.

## Notes
- OMDB returns up to 10 items per page; we use that for pagination.
- The type filter is performed server‑side by passing `type` to OMDB. We **do not** use `array.filter` for filtering search results.
- Favorites are stored by IMDb ID in `localStorage`. Removing uses `splice` (not `.filter`).

## Scripts
- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – preview built app

## Folder Structure
See the repository tree in the project root.

## Accessibility
- Buttons and interactive elements include accessible labels where useful.

## License
MIT
