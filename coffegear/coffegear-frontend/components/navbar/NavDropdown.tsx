"use client";

import { useState } from "react";
import Link from "next/link";
import { FaChevronDown, FaChevronRight, FaFire } from "react-icons/fa";
import { Product } from "@/types";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay } from "swiper/modules";

export interface DropdownItem {
  label: string;
  href: string;
  slug: string;
}

interface NavbarDropdownProps {
  label: string;
  href?: string;
  items: DropdownItem[];
  featuredProduct?: Product | null;
  brands?: { id: number; name: string; slug: string; image?: string }[];
  brandsLoading?: boolean;
  onSubHover?: (slug: string) => void;
  onOpen?: () => void;
}

const NavbarDropdown = ({
  label,
  href = "#",
  items,
  featuredProduct,
  brands,
  brandsLoading,
  onSubHover,
  onOpen,
}: NavbarDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleEnter = () => {
    setIsOpen(true);
    onOpen?.();
  };

  return (
    <div
      className="relative inline-block text-left"
      onMouseEnter={handleEnter}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        className="inline-flex items-center justify-center font-medium  text-[14.5px] px-3 py-2.5 focus:outline-none"
      >
        <Link href={href} className="text-gray-700 hover:text-black transition">
          {label}
        </Link>
        <FaChevronDown className="ml-2" />
      </button>

      {isOpen && (
        <div className="absolute -left-[350px] z-10 grid lg:grid-cols-3 border rounded-xl shadow-xl w-[800px] bg-white">
          <div className="listing-subcats">
            <ul className="p-3 text-xs font-medium text-body">
              {items.map((item) => (
                <li
                  key={item.slug}
                  onMouseEnter={() => onSubHover?.(item.slug)}
                >
                  <Link
                    href={item.href}
                    className="flex justify-between w-full p-3 mb-2 border rounded-lg hover:text-heading"
                  >
                    {item.label} <FaChevronRight className="mt-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hovered-subcategory-first-product-with-details h-full rounded shadow-lg overflow-hidden bg-white">
            {featuredProduct ? (
              <div className="mx-auto flex flex-col items-center ">
                <div className="w-full overflow-hidden">
                  <img
                    className="object-cover w-full h-48 hover:scale-105 transition-transform duration-300"
                    src={
                      featuredProduct.images?.[0]?.image_url ||
                      "/placeholder.png"
                    }
                    alt={featuredProduct.name}
                  />
                </div>

                <div className="text-center p-4">
                  <p className="inline-flex items-center justify-center text-xs font-semibold text-gray-700">
                    Trending <FaFire className="ml-1 text-red-500" />
                  </p>

                  <h3 className="mt-2 text-left text-sm font-bold tracking-tight text-gray-800">
                    {featuredProduct.name}
                  </h3>

                  <p className="mt-3 text-left text-sm text-gray-800">
                    {featuredProduct.description}
                  </p>

                  <p className="mt-3 text-right text-sm font-bold text-gray-900">
                    ${Number(featuredProduct.price).toFixed(2)}
                    {featuredProduct.discount && (
                      <span className="ml-2 text-sm font-semibold text-red-500">
                        -{featuredProduct.discount}%
                      </span>
                    )}
                  </p>

                  <Link
                    href={`/products/${featuredProduct.slug}`}
                    className="mt-28 inline-flex items-center justify-center bg-gray-300 rounded-lg text-xs font-semibold px-5 py-2.5 transition"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ) : (
              <div className="max-w-sm mx-auto animate-pulse flex flex-col items-center">
                <div className="w-full h-48 bg-gray-200 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="h-10 bg-gray-300 rounded w-32"></div>
              </div>
            )}
          </div>

          <div className="shop-by-brand-plus-one-brand-advertisiing rounded-tr-xl overflow-hidden text-left">
            <div className="brand-list w-full bg-[#c69c6d] text-left p-3">
              <p className="text-sm uppercase font-bold">Shop by Brand</p>

              <Swiper
                slidesPerView={3}
                spaceBetween={12}
                breakpoints={{
                  640: { slidesPerView: 4, spaceBetween: 14 },
                  1024: { slidesPerView: 4, spaceBetween: 14 },
                }}
                modules={[Autoplay]}
                autoplay={{
                  delay: 1500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                className="w-full pb-4"
              >
                {brandsLoading && (
                  <SwiperSlide>
                    <p className="text-gray-500 text-md mt-10 text-center">
                      Loading...
                    </p>
                  </SwiperSlide>
                )}

                {brands?.map((brand) => (
                  <SwiperSlide key={brand.id}>
                    <Link href={`/brands/${brand.slug}`}>
                      <img
                        src={brand.image || "/placeholder.png"}
                        alt={brand.name}
                        className="h-14 w-14 object-contain rounded-lg hover:scale-105 transition-transform"
                      />
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="image-cart text-center">
              <img
                className="object-cover rounded-xl p-3"
                src="https://procoffeegear.com/cdn/shop/t/166/assets/add.png?v=51604048773937795431760530912"
                alt=""
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavbarDropdown;
