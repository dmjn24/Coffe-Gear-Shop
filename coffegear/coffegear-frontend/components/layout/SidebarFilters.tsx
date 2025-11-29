"use client";

import { useState, useEffect } from "react";
import { Category, Brand } from "@/types";
import { CategoryLink } from "../categories/CategoryLink";

export interface SidebarFiltersProps {
  slug: string;
  categories: Category[];
  brands: Brand[];
  onFilterChange: (filters: {
    brand?: string;
    min_price?: string;
    max_price?: string;
    in_stock?: boolean;
    discount?: boolean;
    sort?: string;
  }) => void;
}

export default function SidebarFilters({
  slug,
  categories,
  brands,
  onFilterChange,
}: SidebarFiltersProps) {
  const [brand, setBrand] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStock, setInStock] = useState(false);
  const [hasDiscount, setHasDiscount] = useState(false);
  const [sort, setSort] = useState("");

  const safeCategories = Array.isArray(categories) ? categories : [];
  const safeBrands = Array.isArray(brands) ? brands : [];

  useEffect(() => {
    onFilterChange({
      brand,
      min_price: minPrice,
      max_price: maxPrice,
      in_stock: inStock,
      discount: hasDiscount,
      sort,
    });
  }, [brand, minPrice, maxPrice, inStock, hasDiscount, sort, onFilterChange]);

  return (
    <div className="border p-4 rounded-xl space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Categories</h3>
        <ul className="space-y-1">
          {safeCategories.map((cat) => (
            <li key={cat.id}>
              <CategoryLink cat={cat} activeSlug={slug} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Brand</h3>
        <select
          className="w-full border rounded p-2"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="">All brands</option>
          {safeBrands.map((b) => (
            <option key={b.id} value={b.slug}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Price Range</h3>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            className="w-1/2 border rounded p-2"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max"
            className="w-1/2 border rounded p-2"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
          />
          In stock only
        </label>
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={hasDiscount}
            onChange={(e) => setHasDiscount(e.target.checked)}
          />
          Discount only
        </label>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Sort by</h3>
        <select
          className="w-full border rounded p-2"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_high">Price: Low to High</option>
          <option value="price_high_low">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  );
}
