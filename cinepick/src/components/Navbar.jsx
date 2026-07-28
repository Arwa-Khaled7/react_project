import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm px-10 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
        Cinepick
      </h1>

      <div className="flex gap-6 text-gray-600">
        <Link to="/" className="hover:text-purple-600">
          Home
        </Link>

        <Link to="/movies" className="hover:text-purple-600">
          Movies
        </Link>

        <Link to="/favorites" className=" hover:text-purple-600 ">
          Favorites
        </Link>
      </div>
    </nav>
  );
}
