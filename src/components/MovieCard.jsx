import { Link } from 'react-router-dom';
import { isFavorite, toggleFavorite } from '../store/favorites';
import { useMemo, useState } from 'react';

export default function MovieCard({ item }) {
  const initialFav = useMemo(() => isFavorite(item.id), [item.id]);
  const [fav, setFav] = useState(initialFav);

  function onToggle(e) {
    e.preventDefault();
    const nowFav = toggleFavorite(item.id);
    setFav(nowFav);
  }

  return (
    <Link to={`/movie/${item.id}`} className="card overflow-hidden hover:shadow-md transition-shadow">
      {item.poster ? (
        <img src={item.poster} alt={`${item.title} poster`} className="w-full aspect-[2/3] object-cover" />
      ) : (
        <div className="w-full aspect-[2/3] bg-gray-200 grid place-items-center text-gray-500">No Image</div>
      )}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{item.title}</h3>
          <button onClick={onToggle} className={`badge ${fav ? 'bg-yellow-200' : ''}`} aria-label="Toggle favorite">
            {fav ? '★' : '☆'}
          </button>
        </div>
        <div className="text-sm text-gray-600">{item.year} • {item.type}</div>
      </div>
    </Link>
  );
}
