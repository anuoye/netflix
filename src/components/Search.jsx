import { useState } from "react";
import axios from "axios";

const API_KEY =
  import.meta.env.VITE_TMDB_API_KEY;

const IMAGE_BASE =
  "https://image.tmdb.org/t/p/w500";

function Search() {

  const [query, setQuery] = useState("");

  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(false);

  async function searchMovies(e) {

    const value = e.target.value;

    setQuery(value);

    if (value.trim() === "") {
      setMovies([]);
      return;
    }

    try {

      setLoading(true);

      const response = await axios.get(
        `
        https://api.themoviedb.org/3/search/movie
        ?api_key=${API_KEY}
        &query=${value}
        `
      );

      setMovies(response.data.results);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  }

  return (
    <div className="search-section">

      {/* SEARCH INPUT */}
      <div className="search-box">

        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={searchMovies}
          className="search-input"
        />

      </div>

      {/* LOADING */}
      {loading && (
        <h2 className="loading-text">
          Loading...
        </h2>
      )}

      {/* RESULTS */}
      <div className="search-results">

        {movies.map((movie) => (

          <div
            className="search-card"
            key={movie.id}
          >

           <img
  src={
    movie.poster_path
      ? `${IMAGE_BASE}${movie.poster_path}`
      : "https://via.placeholder.com/300x450"
  }
  alt={movie.title}
/>

            <h3>
              {movie.title}
            </h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Search;