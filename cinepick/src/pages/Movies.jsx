import { useState } from "react";
import "../App.css";
import movieData from "../components/Movies_data";
import FilmCard from "../components/FilmCard";
import SearchBar from "../components/SearchBar";
import Navbar from "../components/Navbar";
export default function Movies({ movies, toggleFavorite }) {
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="app">
      {/* <Navbar /> */}
      <div className="header">
        <div>
          <h1>All movies</h1>
          <p>{filteredMovies.length} of 20 titles</p>
        </div>

        <SearchBar search={search} setSearch={setSearch} />
      </div>

      <div className="movie-list">
        {filteredMovies.map((movie) => (
          <FilmCard
            key={movie.id}
            movie={movie}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}
