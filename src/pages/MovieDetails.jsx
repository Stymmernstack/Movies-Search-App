import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails } from '../services/omdb';
import { isFavorite, toggleFavorite } from '../store/favorites';

export default function MovieDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [fav, setFav] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    getMovieDetails(id)
      .then((d) => {
        if (!active) return;
        setData(d);
        setFav(isFavorite(d.id));
      })
      .catch((e) => {
        if (!active) return;
        setError(e.message || 'Failed to load movie');
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => { active = false; };
  }, [id]);

  function onToggleFav() {
    const nowFav = toggleFavorite(id);
    setFav(nowFav);
  }

  if (loading) return <div className="container-px mx-auto py-6">Loading…</div>;
  if (error) return <div className="container-px mx-auto py-6 card p-4 text-red-700 bg-red-50 border-red-200">{error}</div>;
  if (!data) return null;

  return (
    <div className="container-px mx-auto py-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card overflow-hidden">
          {data.poster ? (
            <img src={data.poster} alt={`${data.title} poster`} className="w-full object-cover" />
          ) : (
            <div className="w-full aspect-[2/3] bg-gray-200 grid place-items-center text-gray-500">No Image</div>
          )}
        </div>
        <div className="md:col-span-2 card p-6 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-semibold">{data.title} <span className="text-gray-500 font-normal">({data.year})</span></h1>
            <button onClick={onToggleFav} className={`badge ${fav ? 'bg-yellow-200' : ''}`}>{fav ? '★ Favorite' : '☆ Favorite'}</button>
          </div>
          <div className="text-sm text-gray-600 space-x-2">
            <span className="badge">{data.type}</span>
            {data.rated && <span className="badge">Rated: {data.rated}</span>}
            {data.runtime && <span className="badge">{data.runtime}</span>}
          </div>
          <p className="text-gray-800 leading-relaxed">{data.plot}</p>
          <div className="grid sm:grid-cols-2 gap-2 text-sm">
            <div><span className="font-medium">Genre:</span> {data.genre}</div>
            <div><span className="font-medium">Released:</span> {data.released}</div>
            <div><span className="font-medium">Director:</span> {data.director}</div>
            <div><span className="font-medium">Writer:</span> {data.writer}</div>
            <div className="sm:col-span-2"><span className="font-medium">Cast:</span> {data.actors}</div>
            {data.awards && <div className="sm:col-span-2"><span className="font-medium">Awards:</span> {data.awards}</div>}
          </div>
          {data.ratings?.length > 0 && (
            <div className="pt-2">
              <h3 className="font-semibold mb-2">Ratings</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {data.ratings.map((r, i) => (
                  <li key={i}><span className="font-medium">{r.Source}:</span> {r.Value}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
