const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const requests = {
  trending: `
    https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}
  `,

  netflixOriginals: `
    https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_networks=213
  `,

  topRated: `
    https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}
  `,

  actionMovies: `
    https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28
  `,

  comedyMovies: `
    https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35
  `,
};

export default requests;