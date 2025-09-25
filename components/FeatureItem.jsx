import Image from "next/image";
import {imageSize} from "../libs/common"
const FeatureItem = () => {
  const features = [
    {
      title: "5K Daily Draws",
      drawDate: "Next Draw: Today 7:00pm",
      imgUrl: "/images/5K.png",
      description: `Enter our daily Consolation draw for a chance to win N5,OOO with the tickets you bought for that day only.`,
    },
    {
      title: "20K Weekly Draws",
      drawDate: "Next Draw: Sunday 7:00pm",
      imgUrl: "/images/20K.png",
      description: `Be among our 20 lucky Consolation price winners of N20,000 each every Sunday "Only" if you don't miss buying at least one ticket per day for the 7 days of the week.`,
    },
    {
      title: "Major Weekly Draw",
      drawDate: "Next Draw: Sunday 7:00pm",
      imgUrl: "/images/dubai.png",
      description: `Every ticket bought for the week stands a chance of winning a 1-Week All Expense Paid Trip to DUBAI plus N500,000, a 1 Million naira cash or a plot of land each for 3 winners every Sunday.`,
    },
  ];
  return (
    <>
      {features.map((feature) => {
        return (
          <div
            key={feature.title}
            className="w-full sm:items-center flex-col flex sm:block text-center items-center"
          >
            <div className="relative grid place-content-center mx-auto w-[100px] h-[100px]">
              <Image
                src={`${feature.imgUrl}`}
                alt={feature.title}
                fill
                object-fit="contain"
                sizes={imageSize({ sm: "100px", lg: "100px" })}
              />
            </div>
            <div className="border-l sm:border-l-0 sm:border-t sm:ml-0 border-dashed  py-2  border-gray-800">
              <h3 className="text-lg to-gray-50 font-semibold">
                {feature.title}
              </h3>
              <p className="text-xs text-gray-400 mb-4">{feature.drawDate}</p>
              <p className=" text-gray-400">{feature.description}</p>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default FeatureItem;
