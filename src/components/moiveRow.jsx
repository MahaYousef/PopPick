import { useState, useEffect } from "react";
import "./movieRow.css";

const MovieRow = ({ genre,layout }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(`/api/movies?genre=${genre}`)
      .then((res) => res.json())
      .then((data) => setMovies(data.results))
      .catch((error) => console.log(error));
  }, [genre]);

  return (
    <div className={layout}>
      {movies.map((movie) => (
        <div key={movie.id} className="movie-card" >
          <img src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`} alt={movie.title} />
          {layout === "movie-grid" && (
            <div className="movie-info">
              <h3>{movie.title}</h3>
              <p>⭐ {movie.vote_average.toFixed(1)}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MovieRow;