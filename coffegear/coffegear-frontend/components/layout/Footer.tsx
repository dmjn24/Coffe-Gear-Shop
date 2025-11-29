"use client";

import React from "react";
import Link from "next/link";
import { useMainCategories } from "@/hooks/useCategories";
import {
  FaLocationDot,
  FaPhoneFlip,
  FaPhone,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaRegClock,
} from "react-icons/fa6";

const Footer: React.FC = () => {
  const { data: categories, isLoading, error } = useMainCategories();

  return (
    <footer className="w-full shadow-2xl bg-gray-200 pt-8 text-gray-700 mt-12">
      <div className="max-w-7xl mx-auto px-6 mb-4 grid grid-cols-1 sm:grid-cols-7 gap-6">
        {/* Brand */}
        <div className="col-span-2">
          <h2 className="text-xl font-bold mb-3 text-gray-900">CafeGear</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Your favorite coffee, bar, and lifestyle gear store. Shop with ease
            — crafted for coffee lovers and enthusiasts.
          </p>

          {/* Social */}
          <h3 className="text-md font-semibold mb-3 text-gray-900">
            Follow Us
          </h3>
          <div className="flex space-x-5 mb-4">
            <Link
              href="https://facebook.com"
              target="_blank"
              className="hover:text-black"
            >
              <FaFacebook className="w-5 h-5" />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              className="hover:text-black"
            >
              <FaInstagram className="w-5 h-5" />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              className="hover:text-black"
            >
              <FaTwitter className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="list-links grid grid-cols-1 sm:grid-cols-5 col-span-5 gap-6">
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-red-500">Failed to load categories</p>
          ) : (
            categories?.map((category) => (
              <div key={category.id}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="text-md font-semibold mb-3 text-gray-900 hover:text-black transition block"
                >
                  {category.name}
                </Link>

                <ul className="space-y-2 text-sm">
                  {category.children?.slice(0, 6).map((sub) => (
                    <li key={sub.id}>
                      <Link
                        href={`/categories/${sub.slug}`}
                        className="hover:text-black transition"
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}

          <div>
            <h3 className="text-md font-semibold mb-3 text-gray-900">More</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-black transition">
                  Affiliate Program
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-black transition">
                  Shipping, Returns & Refunds
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-black transition">
                  Warranty Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-black transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-black transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="contact-header max-w-7xl px-6 mx-auto">
        <h3 className="text-md font-semibold text-gray-900">Contact Details</h3>
      </div>

      <div className="contact-main max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-6">
        <div>
          <p className="text-sm mt-4 inline-flex">
            <FaLocationDot className="w-5 h-5 mt-2 mx-2" />
            15401 Decker Lake Rd <br /> Manor, TX 78653
          </p>
        </div>
        <div>
          <p className="text-sm mt-4 inline-flex">
            <FaEnvelope className="w-5 h-5 mt-2 mx-2" />
            info@coffeegear.com <br /> tech@coffeegear.com
          </p>
        </div>
        <div>
          <p className="text-sm mt-4 inline-flex">
            <FaPhone className="w-5 h-5 mt-2 mx-2" />
            Coffee Gear: <br /> +1 (502) 240-2455
          </p>
        </div>
        <div>
          <p className="text-sm mt-4 inline-flex">
            <FaPhoneFlip className="w-5 h-5 mt-2 mx-2" />
            Customer Support: <br /> +1 (133) 320-0313
          </p>
        </div>
        <div>
          <p className="text-sm mt-4 inline-flex">
            <FaPhoneFlip className="w-5 h-5 mt-2 mx-2" />
            Sales: <br /> +1 (608) 120-0222
          </p>
        </div>
        <div>
          <p className="text-sm mt-4 inline-flex">
            <FaRegClock className="w-5 h-5 mt-2 mx-2" />
            Warehouse Hours: <br /> Monday - Friday 10AM–6PM
          </p>
        </div>
      </div>

      <div className="bg-[#c69c6d] shadow-2xl py-4 mt-8 text-center text-sm text-white">
        © {new Date().getFullYear()} CafeGear. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
