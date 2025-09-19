import { useEffect, useState } from 'react';

export default function SearchBar({ initialQuery = '', initialType = '', onSearch }) {
  const [q, setQ] = useState(initialQuery);
  const [type, setType] = useState(initialType);

  useEffect(() => {
    setQ(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setType(initialType);
  }, [initialType]);

  function submit(e) {
    e.preventDefault();
    onSearch({ q, type, page: 1 });
  }

  return (
    <form onSubmit={submit} className="card p-4 flex flex-col md:flex-row gap-3">
      <input
        className="input"
        placeholder="Search movies, series, episodes..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <select
        className="select"
        value={type}
        onChange={(e) => setType(e.target.value)}
        aria-label="Type filter"
        title="Filter by type (uses OMDB API, not array.filter)"
      >
        <option value="">All Types</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="episode">Episode</option>
      </select>
      <button type="submit" className="btn-primary">Search</button>
    </form>
  );
}
