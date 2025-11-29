"use client";

import React from "react";
import ProductCard from "./ProductCard";
import { Product } from "@/types";

interface Props {
  products: Product[];
  isLoading?: boolean;
  isError?: boolean;
  limit?: number;
}

const ProductGrid: React.FC<Props> = ({
  products,
  isLoading,
  isError,
  limit = 5,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
        {Array.from({ length: limit }).map((_, i) => (
          <div
            key={i}
            className="border border-gray-200 p-4 rounded-xl bg-gray-100 shadow-sm animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-red-500 text-center col-span-full">
        Failed to load products.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
      {products.slice(0, limit).map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
