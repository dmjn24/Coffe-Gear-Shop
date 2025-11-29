"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { Autoplay, Navigation } from "swiper/modules";

const Header: React.FC = () => {
  return (
    <header className="bg-[#c69c6d] text-center text-white py-1.5 text-xs relative">
      <Swiper
        navigation={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        modules={[Autoplay, Navigation]}
        className="w-full"
      >
        <SwiperSlide>Flash Deals 50%</SwiperSlide>
        <SwiperSlide>Deals Flash 50%</SwiperSlide>
      </Swiper>

      <style jsx global>{`
        /* override default Swiper arrows */
        .swiper-button-next,
        .swiper-button-prev {
          color: #e2e8f0; /* Tailwind gray-300 */
        }
      `}</style>
    </header>
  );
};

export default Header;
