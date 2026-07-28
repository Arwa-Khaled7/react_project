import FilmCard from "./FilmCard";
function MovieList({ movies }) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <FilmCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
