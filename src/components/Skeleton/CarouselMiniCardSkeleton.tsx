import React from "react";

function CarouselMiniCardSkeleton() {
  return (
    <div className="col-xl-12 col">
      <div className="flex gap-2 placeholder-glow">
        <div className="w-[100px] aspect-[4/6] placeholder"></div>
        <div className="flex flex-col justify-between py-2">
          <div className="leading-5 w-[280px]">
            <h2 className={"w-[40%] placeholder"}></h2>
            <p className="text-md w-[100%] placeholder"></p>
            <p className="text-md w-[95%] placeholder"></p>
            <p className="text-md w-[30%] placeholder"></p>
          </div>
          <div className="flex items-center gap-1 w-[20%] placeholder"></div>
        </div>
      </div>
    </div>
  );
}

export default CarouselMiniCardSkeleton;
