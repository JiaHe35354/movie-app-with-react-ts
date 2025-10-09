import type { CarouselMovieType } from "../../utils/constant";
import { FiThumbsUp } from "react-icons/fi";
import { imagePath } from "../../utils/constant";
import { Link } from "react-router-dom";

interface HomeCarouselProps {
  movies: CarouselMovieType[];
}

function HomeCarousel({ movies }: HomeCarouselProps) {
  return (
    <div className="carousel-inner h-full">
      {movies.map((movie, index) => (
        <Link key={index} to={`/details/${movie.id}`}>
          <div
            key={index}
            className={`carousel-item ${index == 0 ? "active" : ""} h-full`}
          >
            <div className="relative h-full">
              <img
                src={imagePath + movie?.backdrop_path}
                className="w-full h-full min-h-[300px] object-cover aspect-[7/4]"
                alt=""
              />
              <div
                className={`absolute w-full h-full top-0 left-0 bg-black opacity-10 hover:opacity-20 `}
              ></div>
              <div className="absolute bottom-0 h-44 w-full _carouselGradient"></div>
            </div>
            <div className="absolute bottom-0 md:flex items-end gap-4 px-4">
              <img
                src={imagePath + movie?.poster_path}
                className="md:w-[160px] w-[120px] aspect-[4/6]"
                alt=""
              />
              <div className="flex flex-col gap-2">
                <h1 className="lg:text-4xl md:text-3xl sm:text-2xl text-xl text-white">
                  {movie?.title}
                </h1>
                <h2 className="w-[95%] lg:text-xl md:text-lg text-base text-zinc-400 line-clamp-3">
                  {movie?.overview}
                </h2>
                <div className="flex items-center gap-1 text-zinc-400 lg:text-lg md:text-base text-sm">
                  <FiThumbsUp />
                  <h3>{movie?.vote_count}</h3>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default HomeCarousel;
