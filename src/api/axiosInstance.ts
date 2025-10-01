import axios from "axios";

export const baseApi = axios.create({
  baseURL: "https://api.themoviedb.org",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNGFmYzZlNWUzMDhhZjkwMjRlNGUzNTI5YTVhOTk5MCIsIm5iZiI6MTc1OTMwMjkxOC4xNTUsInN1YiI6IjY4ZGNkNTA2MTA0MjBlMmU4MWUxZDZjZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.UAXNIzjrhvCAsfdlPxJe-OjxqOBhqge16HD1TV7vA84",
  },
});
