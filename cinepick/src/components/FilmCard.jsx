function FilmCard({ movie, toggleFavorite, isFavoritesPage = false }) {
  return (
    <div className="film-card">
      <div className="image-container">
        <span className="category">{movie.category}</span>

        <img className="film-image" src={movie.image} alt={movie.title} />
      </div>

      <div className="film-info">
        <h2>{movie.title}</h2>

        <p>{movie.year}</p>

        <div className="buttons">
          <button
            onClick={() => toggleFavorite(movie.id)}
            className={
              movie.isFavorite ? "favorite-btn active" : "favorite-btn"
            }
          >
            {movie.isFavorite ? "💜 Favorited" : "❤️ Favorite"}
          </button>

          {isFavoritesPage && (
            <button
              onClick={() => toggleFavorite(movie.id)}
              className="remove-btn"
            >
              🗑
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilmCard;
