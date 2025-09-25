import React, { useState, useEffect } from "react";
import Image from "next/image";
import useWindowDimensions from "./useWindowDimension";
import { imageSize } from "../libs/common";

const Item = ({ url }) => {
  const [isMobile, setIsMobile] = useState(false);

  const { width } = useWindowDimensions();
  useEffect(() => {
    if (width < 1024) {
      return setIsMobile(true);
    }
    return setIsMobile(false);
  }, [width]);

  if (isMobile) {
    return (
      <div className="flex-none pb-3 lg:pb-0  ml-[1.93878%] flex-shrink-0 w-[77.5vw] max-w-[85vw]">
        <div
          className="relative block overflow-hidden rounded w-full"
          style={{ height: `calc(${width}px - 80px)` }}
        >
          <Image
            src={url}
            alt="Winner"
            fill
            object-fit="cover"
            sizes={imageSize({ sm: "50vw", lg: "20vw" })}
          />
        </div>
      </div>
    );
  } else {
    return (
      <div className="flex-none pb-3 lg:pb-0  ml-[1.93878%] flex-shrink-0 w-[85.5%] max-w-[90%]">
        <div className="relative block overflow-hidden rounded w-full h-[250px]">
          <Image
            src={url}
            alt="Winner"
            fill
            object-fit="cover"
            sizes={imageSize({ sm: "50vw", lg: "20vw" })}
          />
        </div>
      </div>
    );
  }
};

const data = [{ url: "/Winners01Fame.jpg" }, { url: "/Winners01Profile.jpg" }];

const WinnersSlide = () => {
  return (
    <div className="px-2 lg:px-0 w-full">
      <div className="flex overflow-x-auto ml-[-1.97711%;]">
        {data?.map((winner, index) => {
          return <Item key={index} {...winner} />;
        })}
      </div>
    </div>
  );
};

export default WinnersSlide;
