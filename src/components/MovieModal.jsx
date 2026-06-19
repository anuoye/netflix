import YouTube from "react-youtube";
import movieTrailer from "movie-trailer";

import { useEffect, useState } from "react";

function MovieModal({ movie, onClose }) {

  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {

    if (!movie) return;

    movieTrailer(movie?.title || movie?.name || "")
      .then((url) => {

        const urlParams = new URLSearchParams(
          new URL(url).search
        );

        setTrailerUrl(urlParams.get("v"));

      })
      .catch(() => setTrailerUrl(null));

  }, [movie]);

  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>

      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >

        <button className="close-btn" onClick={onClose}>
          ✖
        </button>

        <h2 className="modal-title">
          {movie.title || movie.name}
        </h2>

        {trailerUrl ? (
          <YouTube
            videoId={trailerUrl}
            className="youtube-frame"
          />
        ) : (
          <p className="no-trailer">
            Trailer not available
          </p>
        )}

        <p className="modal-overview">
          {movie.overview}
        </p>

      </div>

    </div>
  );
}

export default MovieModal;