import requests from "../api/tmdb";

const sections = [
  {
    title: "Trending Now",
    fetchUrl: requests.trending,
  },

  {
    title: "Netflix Originals",
    fetchUrl: requests.netflixOriginals,
  },

  {
    title: "Top Rated",
    fetchUrl: requests.topRated,
  },

  {
    title: "Action Movies",
    fetchUrl: requests.actionMovies,
  },

  {
    title: "Comedy Movies",
    fetchUrl: requests.comedyMovies,
  },
];

export default sections;