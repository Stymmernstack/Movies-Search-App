import { useEffect, useState } from 'react';
import { getFavorites } from '../store/favorites';
import { getMovieDetails } from '../services/omdb';
import MovieCard from '../components/MovieCard';

export default function FavoritesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const ids = getFavorites();

    async function load() {
      setLoading(true);
      const results = [];
      for (let i = 0; i < ids.length; i++) {
        try {
          const d = await getMovieDetails(ids[i]);
          // Minimal shape for MovieCard
          results.push({
            id: d.id,
            title: d.title,
            year: d.year,
            type: d.type,
            poster: d.poster,
          });
        } catch {
          // ignore failures per item
        }
      }
      if (!active) return;
      setItems(results);
      setLoading(false);
    }

    load();
    return () => { active = false; };
  }, []);

  if (loading) return <div className="container-px mx-auto py-6">Loading…</div>;

  return (
    <div className="container-px mx-auto py-6 space-y-4">
      <h1 className="text-xl font-semibold">Your Favorites</h1>
      {items.length === 0 ? (
        <div className="card p-4 text-gray-600">No favorites yet.</div>
      ) : (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {items.map((item) => (
            <MovieCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
