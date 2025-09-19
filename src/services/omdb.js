const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_OMDB_BASE_URL || 'https://www.omdbapi.com/';

function toQuery(params) {
  const usp = new URLSearchParams({ apikey: API_KEY, ...params });
  return `${BASE_URL}?${usp.toString()}`;
}

/**
 * Search movies/series/episodes by text with optional type and page.
 * We DO NOT use Array.filter; filtering is delegated to OMDB via the `type` query.
 */
export async function searchMovies({ query, page = 1, type = '' }) {
  if (!query || query.trim() === '') {
    return { items: [], total: 0 };
  }
  const params = { s: query.trim(), page: String(page) };
  if (type) params.type = type; // movie | series | episode

  const url = toQuery(params);
  const res = await fetch(url);
  if (!res.ok) throw new Error('Network error while reaching OMDB.');
  const data = await res.json();

  if (data.Response === 'False') {
    // OMDB returns Response: "False" on errors or no results
    const message = data.Error || 'No results';
    return { items: [], total: 0, error: message };
  }

  // Map minimal fields
  const items = (data.Search || []).map((m) => ({
    id: m.imdbID,
    title: m.Title,
    year: m.Year,
    type: m.Type,
    poster: m.Poster && m.Poster !== 'N/A' ? m.Poster : null,
  }));
  const total = Number(data.totalResults || 0);
  return { items, total };
}

/** Get detailed information for a specific IMDb ID */
export async function getMovieDetails(id) {
  const url = toQuery({ i: id, plot: 'full' });
  const res = await fetch(url);
  if (!res.ok) throw new Error('Network error while reaching OMDB.');
  const data = await res.json();
  if (data.Response === 'False') throw new Error(data.Error || 'Movie not found');

  return {
    id: data.imdbID,
    title: data.Title,
    year: data.Year,
    rated: data.Rated,
    released: data.Released,
    runtime: data.Runtime,
    genre: data.Genre,
    director: data.Director,
    writer: data.Writer,
    actors: data.Actors,
    plot: data.Plot,
    language: data.Language,
    country: data.Country,
    awards: data.Awards,
    poster: data.Poster && data.Poster !== 'N/A' ? data.Poster : null,
    ratings: data.Ratings || [],
    type: data.Type,
  };
}
