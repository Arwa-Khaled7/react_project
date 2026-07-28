import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white mt-5">
      <div className="max-w mx-auto px-10 py-2 flex justify-between items-center">
        <p className="text-gray-500">© 2026 Cinepick. Built with React.</p>

        <div className="flex gap-8 text-gray-600">
          <Link to="/movies" className="hover:text-purple-600 transition">
            Movies
          </Link>

          <Link to="/favorites" className="hover:text-purple-600 transition">
            Favorites
          </Link>

          <a href="/#contact" className="hover:text-purple-600 transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
