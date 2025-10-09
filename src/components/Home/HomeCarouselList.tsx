import { type CarouselMovieType } from "../../utils/constant";
import CarouselMiniCardSkeleton from "../Skeleton/CarouselMiniCardSkeleton";
import CarouselMiniCard from "./CarouselMiniCard";

interface HomeCarouselListProps {
  next: number[];
  movies: CarouselMovieType[];
}

function HomeCarouselList({ next, movies }: HomeCarouselListProps) {
  return (
    <div>
      <h1 className="font-bold text-xl text-yellow-500 ">Up Next</h1>
      <div className="row">
        {movies.length > 0
          ? next.map((item, index) => (
              <CarouselMiniCard
                movies={movies}
                item={item}
                index={index}
                key={index}
              />
            ))
          : [...Array(3)].map((_, index) => (
              <CarouselMiniCardSkeleton key={index} />
            ))}
      </div>
    </div>
  );
}

export default HomeCarouselList;
