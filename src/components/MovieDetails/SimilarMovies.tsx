import { useCallback, useEffect, useState } from "react";
import { baseApi } from "../../api/axiosInstance";
import type { MovieCardType } from "../../utils/constant";
import MovieList from "../Home/MovieList";
import LoadMoreBtn from "../Button/LoadMoreBtn";

function SimilarMovies({ movieId }: { movieId: string }) {
  const [movies, setMovies] = useState<MovieCardType[]>([]);
  const [page, setPage] = useState<number>(1);

  const fetchSimilarMovies = useCallback(
    async (page: number, reset = false) => {
      try {
        const response = await baseApi.get(
          `/3/movie/${movieId}/similar?language=en-US&page=${page}`
        );
        console.log(response.data.results);
        setMovies((prev) =>
          reset ? response.data.results : [...prev, ...response.data.results]
        );
      } catch (e) {
        console.log("Fetch similar movies error", e);
      }
    },
    [movieId]
  );

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchSimilarMovies(nextPage);
  };

  useEffect(() => {
    setMovies([]);
    setPage(1);
    fetchSimilarMovies(1, true);
  }, [movieId, fetchSimilarMovies]);

  return (
    <div>
      <MovieList movies={movies} title="Similar Movies" />
      {movies.length > 0 && (
        <div onClick={handleLoadMore}>
          <LoadMoreBtn />
        </div>
      )}
    </div>
  );
}

export default SimilarMovies;
