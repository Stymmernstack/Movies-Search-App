import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  const navClass = ({ isActive }) =>
    `px-3 py-2 rounded-xl text-sm ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`;

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container-px mx-auto flex items-center justify-between py-4">
        <Link to="/" className="text-xl font-semibold">🎬 OMDB Finder</Link>
        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navClass} end>Search</NavLink>
          <NavLink to="/favorites" className={navClass}>Favorites</NavLink>
        </nav>
      </div>
    </header>
  );
}
