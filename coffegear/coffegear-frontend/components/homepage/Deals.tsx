"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { Autoplay, Navigation, Pagination } from "swiper/modules";

const Deals: React.FC = () => {
  return (
    <section className="w-full text-white relative">
      <Swiper
        navigation={true}
        pagination={{
          dynamicBullets: true,
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        modules={[Autoplay, Navigation, Pagination]}
        className="w-full"
      >
        <SwiperSlide>
          <section className="bg-cover w-full h-[88vh] bg-no-repeat bg-[url('https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?_gl=1*1b9ip3e*_ga*MjEzMTgxMzM0Mi4xNzYzMTYwNDI3*_ga_8JE65Q40S6*czE3NjMxNjA0MjYkbzEkZzEkdDE3NjMxNjA5MDAkajE4JGwwJGgw')]">
            <div className="px-14 w-2/4 py-24 lg:py-36 text-left">
              <img
                src="https://cdn.shopify.com/s/files/1/0567/8563/3459/files/early-bird-text-img.svg?v=1762869671"
                alt="up-to-15%"
                className="px-10"
              />
              <p className="mb-3 font-semibold text-2xl text-white sm:px-14 uppercase">
                This week only
              </p>
              <p className="mb-8 font-semibold text-lg text-white sm:px-14 uppercase">
                earlybird discounts ahead of the rush!
              </p>
              <div className="flex flex-col space-y-4 sm:px-14 sm:flex-row sm:justify-start sm:space-y-0 md:space-x-4">
                <a
                  href="/"
                  type="button"
                  className="inline-flex text-white bg-[#c69c6d] border border-transparent rounded-lg uppercase font-semibold text-sm px-5 py-3 focus:outline-none"
                >
                  shop bestseller discounts
                </a>
              </div>
            </div>
          </section>
        </SwiperSlide>

        <SwiperSlide>
          <section className="bg-cover w-full h-[88vh] bg-no-repeat bg-[url('https://images.pexels.com/photos/1467573/pexels-photo-1467573.jpeg?_gl=1*13gf2oa*_ga*MjEzMTgxMzM0Mi4xNzYzMTYwNDI3*_ga_8JE65Q40S6*czE3NjMyMTQxODEkbzIkZzEkdDE3NjMyMTQyNTAkajU5JGwwJGgw')]">
            <div className="px-14 w-2/4 py-24 lg:py-36 text-left">
              <img
                src="https://cdn.shopify.com/s/files/1/0567/8563/3459/files/early-bird-start-text-new.svg?v=1762979376"
                alt="up-to-15%"
                className="px-10"
              />
              <p className="mb-3 font-semibold text-2xl text-white mt-10 sm:px-14 uppercase">
                espresso machines & grinders
              </p>

              <div className="flex flex-col text-center space-y-4 mt-6 sm:px-14 sm:flex-row sm:justify-start sm:space-y-0 md:space-x-4">
                <a
                  href="/"
                  type="button"
                  className="inline-flex items-center justify-center w-[190px] text-white bg-[#c69c6d] border border-transparent rounded-lg uppercase font-semibold text-sm px-5 py-3 focus:outline-none"
                >
                  espresso machines
                </a>
                <a
                  href="/"
                  type="button"
                  className="inline-flex w-[190px] items-center justify-center text-white bg-[#c69c6d] border border-transparent rounded-lg uppercase font-semibold text-sm px-5 py-3 focus:outline-none"
                >
                  grinders
                </a>
              </div>
            </div>
          </section>
        </SwiperSlide>
      </Swiper>

      <style jsx global>{`
        /* override default Swiper arrows */
        .swiper-button-next,
        .swiper-button-prev {
          color: #9ca3af; /* gray-400 */
        }

        /* pagination bullets - bigger */
        .swiper-pagination-bullet {
          width: 12px !important;
          height: 12px !important;
          background: #9ca3af !important;
          opacity: 1 !important;
          margin: 8px 6px !important; /* bigger spacing */
        }

        .swiper-pagination-bullet-active {
          background: #6b7280 !important; /* gray-500 */
          width: 14px !important;
          height: 14px !important;
        }

        /* pagination container margin (moves whole dots row) */
        .swiper-pagination {
          margin-bottom: 15px !important;
        }
      `}</style>
    </section>
  );
};

export default Deals;
