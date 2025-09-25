import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Pagination, Autoplay } from "swiper";
import Image from "next/image";
import {imageSize} from "../libs/common"

const banners = [
  {
    src: "/images/slide1.png",
    alt: "Huge Winnings",
    priority: true,
  },
  {
    src: "/images/slide2.jpg",
    alt: "Dubai Draw",
  },
  {
    src: "/images/slide3.png",
    alt: "20k Weekly Consolation Prizes",
  },
  {
    src: "/images/slide4.png",
    alt: "5k Daily Consolation Prizes",
  },
];

const Banners = () => {
  SwiperCore.use([Pagination, Autoplay]);
  return (
    <div className="w-full p-1 sm:p-0 bg-slate-700 relative overflow-hidden">
      <Swiper
        slidesPerView={1}
        className="h-full"
        // pagination={{
        //   clickable: true,
        // }}
        autoplay={{
          delay: 8000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.src}>
            <div className="relative overflow-hidden w-full aspect-[6/3] rounded">
              <Image
                src={banner?.src}
                alt={banner?.alt}
                priority={banner?.priority}
                fill
                object-fit="cover"
                quality={70}
                sizes={imageSize({ sm: "100vw", lg: "50vw" })}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banners;
