import { useState } from "react";
import { imagePath, type MovieCardType } from "../../utils/constant";
import { Link } from "react-router-dom";

interface MovieCardProps {
  movieData: MovieCardType;
}

function MovieCard({ movieData }: MovieCardProps) {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <Link to={`/details/${movieData.id}`}>
      <div
        className="col"
        onMouseEnter={() => setHover(movieData.id)}
        onMouseLeave={() => setHover(null)}
      >
        <div
          className={`my-3 border-2 border-zinc-800 rounded-lg overflow-hidden ${
            movieData.id === hover ? "scale-[102%]" : ""
          } duration-200`}
        >
          <div className="relative overflow-hidden">
            <img
              src={imagePath + movieData.poster_path}
              className="aspect-[3/4]"
              alt=""
            />
            <div className="absolute -bottom-6 w-full h-28 _carouselGradient"></div>
          </div>
          <div className="bg-[#222] p-2">
            <h1
              className={`md:text-[17px] text-sm font-semibold line-clamp-1 ${
                movieData.id === hover ? "underline" : ""
              }`}
            >
              {movieData.title}
            </h1>
            <div className="md:text-[15px] text-[13px] text-zinc-300 mt-2">
              <h2>Rating : {movieData.vote_average.toFixed(1)}</h2>
              <h3>Language : {movieData.original_language}</h3>
              <h3>Release : {movieData.release_date}</h3>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
