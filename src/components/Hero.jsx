import { useEffect, useState } from "react";
import axios from "axios";

const API_KEY =
  import.meta.env.VITE_TMDB_API_KEY;

function Hero() {

  const [movie, setMovie] = useState({});

  useEffect(() => {

    async function fetchHeroMovie() {

      const request = await axios.get(
        `https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}`
      );

      const movies = request.data.results;

      setMovie(
        movies[
          Math.floor(Math.random() * movies.length)
        ]
      );
    }

    fetchHeroMovie();

  }, []);

  return (
    <header
      className="hero-section"
      style={{
        backgroundImage: `
          url(
            https://image.tmdb.org/t/p/original${movie.backdrop_path}
          )
        `,
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >

      <div className="hero-overlay"></div>

      <div className="hero-content fade-up">

        <h1 className="hero-title">
          {movie.title || movie.name}
        </h1>

        <p className="hero-description">
          {movie.overview}
        </p>

        <div className="flex gap-4 mt-6">

          <button className="play-btn netflix-btn px-8 py-3 rounded-lg font-bold">
            ▶ Play
          </button>

          <button className="info-btn netflix-btn px-8 py-3 rounded-lg">
            More Info
          </button>

        </div>

      </div>

    </header>
  );
}

export default Hero;