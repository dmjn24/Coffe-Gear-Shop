"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProductsByCategorySlug } from "@/lib/api/products";
import { Product } from "@/types";
import ProductGrid from "./ProductGrid";

const BestSellers: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"brewers" | "grinders">(
    "brewers"
  );

  const brewersQuery = useQuery<Product[]>({
    queryKey: ["products", "category", "brewers"],
    queryFn: () => fetchProductsByCategorySlug("brewers"),
    staleTime: 1000 * 60 * 10,
  });

  const grindersQuery = useQuery<Product[]>({
    queryKey: ["products", "category", "grinders"],
    queryFn: () => fetchProductsByCategorySlug("grinders"),
    staleTime: 1000 * 60 * 10,
  });

  const products =
    activeCategory === "brewers"
      ? brewersQuery.data ?? []
      : grindersQuery.data ?? [];
  const isLoading = brewersQuery.isLoading || grindersQuery.isLoading;
  const isError = brewersQuery.isError || grindersQuery.isError;

  return (
    <section className="p-8 w-full">
      <h2 className="text-3xl text-center md:text-4xl font-bold uppercase text-gray-800 mb-4 tracking-wide">
        Our Bestsellers
      </h2>

      <div className="flex justify-center space-x-4 mb-10 mt-4 bg-gray-300 w-[230px] mx-auto py-1 rounded-lg">
        <button
          onClick={() => setActiveCategory("brewers")}
          className={`px-6 py-3 rounded-lg uppercase font-semibold text-xs transition ${
            activeCategory === "brewers"
              ? "bg-[#c69c6d] text-white"
              : "bg-gray-300 text-gray-800"
          }`}
        >
          Brewers
        </button>

        <button
          onClick={() => setActiveCategory("grinders")}
          className={`px-6 py-3 rounded-lg uppercase font-semibold text-xs transition ${
            activeCategory === "grinders"
              ? "bg-[#c69c6d] text-white"
              : "bg-gray-300 text-gray-800"
          }`}
        >
          Grinders
        </button>
      </div>

      <ProductGrid
        products={products}
        isLoading={isLoading}
        isError={isError}
      />
    </section>
  );
};

export default BestSellers;
