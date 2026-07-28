import FilmCard from "../components/FilmCard";
import { Link } from "react-router-dom";

export default function Favorites({ movies, toggleFavorite }) {
  const favoriteMovies = movies.filter((movie) => movie.isFavorite);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto pt-20 pb-20">
        <div className="mb-10">
          <h2 className="text-4xl ">❤️ Your Favorites</h2>

          <p className="text-gray-500 mt-2">{favoriteMovies.length} Saved</p>
        </div>

        {favoriteMovies.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-md h-[350px] flex flex-col justify-center items-center">
            <h2 className="text-3xl font-semibold">No Favorites Yet</h2>

            <p className="text-gray-500 mt-3">Add your favorite movies here.</p>

            <Link
              to="/movies"
              className="mt-8 px-7 py-3 rounded-full  bg-gradient-to-r from-purple-500 via-fuchsia-500 to-orange-400 text-white"
            >
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="movie-list">
            {favoriteMovies.map((movie) => (
              <FilmCard
                key={movie.id}
                movie={movie}
                toggleFavorite={toggleFavorite}
                isFavoritesPage={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
