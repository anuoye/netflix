import { useEffect, useState } from "react";
import axios from "axios";

import SkeletonCard from "./SkeletonCard";

import { LazyLoadImage }
from "react-lazy-load-image-component";

import "react-lazy-load-image-component/src/effects/blur.css";

const base_url =
  "https://image.tmdb.org/t/p/original";

function MovieRow({ title, fetchUrl, onMovieClick }) {

  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function fetchMovies() {

      try {

        setLoading(true);

        const request =
          await axios.get(fetchUrl);

        setMovies(request.data.results);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    }

    fetchMovies();

  }, [fetchUrl]);

  return (
    <div className="movie-row">

      <h2 className="movie-row-title">
        {title}
      </h2>

      <div className="movie-container">

        {loading
          ? Array(6)
              .fill()
              .map((_, index) => (
                <SkeletonCard key={index} />
              ))

          : movies.map((movie) => (

            <div
  className="movie-card"
  key={movie.id}
  onClick={() => onMovieClick(movie)}
>

              <LazyLoadImage
                src={
                  `${base_url}${movie.backdrop_path}`
                }

                alt={
                  movie.title || movie.name
                }

                effect="blur"

                className="movie-image"
              />

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default MovieRow;