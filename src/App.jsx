import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import SearchPage from './pages/Search';
import MovieDetails from './pages/MovieDetails';
import FavoritesPage from './pages/Favorites';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
      <footer className="text-center text-xs text-gray-500 py-6">Data from OMDB API</footer>
    </div>
  );
}
