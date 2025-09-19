import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import { searchMovies } from '../services/omdb';

const PAGE_SIZE = 10; // OMDB returns 10 per page

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function runSearch({ q, type, page }) {
    setLoading(true);
    setError('');
    setItems([]);
    try {
      const { items, total, error } = await searchMovies({ query: q, page, type });
      if (error) setError(error);
      setItems(items);
      setTotal(total);
      setQuery(q);
      setType(type);
      setPage(page);
    } catch (e) {
      setError(e.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  // Initial demo search
  useEffect(() => {
    runSearch({ q: 'Batman', type: '', page: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container-px mx-auto py-6 space-y-6">
      <SearchBar
        initialQuery={query}
        initialType={type}
        onSearch={runSearch}
      />

      {loading && (
        <div className="text-center text-gray-600">Loading…</div>
      )}

      {!loading && error && (
        <div className="card p-4 text-center text-red-700 bg-red-50 border-red-200">{error}</div>
      )}

      {!loading && !error && items.length === 0 && query && (
        <div className="card p-4 text-center text-gray-600">No results found.</div>
      )}

      {!loading && items.length > 0 && (
        <>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {items.map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </div>
          <Pagination
            page={page}
            total={total}
            pageSize={PAGE_SIZE}
            onPage={(p) => runSearch({ q: query, type, page: p })}
          />
        </>
      )}
    </div>
  );
}
