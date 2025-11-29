"use client";

import React from "react";
import { Product } from "@/types";

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div className="border border-gray-200 p-4 rounded-xl bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition h-[360px] flex flex-col">
      <img
        src={
          product.images?.[0]?.image_url ||
          "https://community.softr.io/uploads/db9110/original/2X/7/74e6e7e382d0ff5d7773ca9a87e6f6f8817a68a6.jpeg"
        }
        alt={product.name}
        className="w-full h-40 object-contain rounded-lg mb-3 shrink-0"
      />

      <h2 className="font-semibold mt-1 text-gray-900 text-lg line-clamp-2">
        {product.name}
      </h2>

      <p className="text-gray-600 text-sm line-clamp-2 grow">
        {product.description}
      </p>

      <p className="text-[#c69c6d] text-lg font-bold mt-2">${product.price}</p>
    </div>
  );
};

export default ProductCard;
