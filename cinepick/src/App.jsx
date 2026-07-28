import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import movieData from "./components/Movies_data";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Favorites from "./pages/Favorites";

function App() {
  const [movies, setMovies] = useState(movieData);

  const toggleFavorite = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id ? { ...movie, isFavorite: !movie.isFavorite } : movie,
      ),
    );
  };

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/movies"
        element={<Movies movies={movies} toggleFavorite={toggleFavorite} />}
      />

      <Route
        path="/favorites"
        element={<Favorites movies={movies} toggleFavorite={toggleFavorite} />}
      />
    </Routes>
  );
}

export default App;
