import { useState } from "react";

import { FiThumbsUp } from "react-icons/fi";
import { imagePath, type CarouselMovieType } from "../../utils/constant";
import { Link } from "react-router-dom";

interface CarouselMiniCardProps {
  movies: CarouselMovieType[];
  item: number;
  index: number;
}

function CarouselMiniCard({ movies, item, index }: CarouselMiniCardProps) {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <Link to={`/details/${movies[item].id}`} className="col-xl-12 col">
      <div
        className="flex gap-2"
        onMouseEnter={() => setHover(index)}
        onMouseLeave={() => setHover(null)}
      >
        <img
          src={imagePath + movies[item]?.poster_path}
          className="w-[100px] aspect-[4/6]"
          alt=""
        />
        <div className="flex flex-col justify-between py-2">
          <div className="leading-5">
            <h2 className={`mb-1 ${hover === index ? "underline" : ""}`}>
              {movies[item]?.title}
            </h2>
            <p className="text-md text-zinc-300 line-clamp-3">
              {movies[item]?.overview}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <FiThumbsUp />
            <h2>{movies[item]?.vote_count}</h2>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default CarouselMiniCard;
