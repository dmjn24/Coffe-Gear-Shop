"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchFeaturedProduct,
  fetchProductsByCategorySlug,
  fetchProductBySlug,
} from "@/lib/api/products";
import { Product } from "@/types";

export const useFeaturedProduct = (slug?: string) =>
  useQuery<Product>({
    queryKey: ["products", "featured", slug],
    queryFn: () => fetchFeaturedProduct(String(slug)),
    staleTime: 1000 * 30,
    enabled: !!slug,
  });

export const useProductsByCategory = (
  slug?: string,
  filters?: Record<string, any>
) =>
  useQuery<Product[]>({
    queryKey: ["products", "category", slug, filters],
    queryFn: () => fetchProductsByCategorySlug(slug!, filters),
    staleTime: 1000 * 60 * 10,
    enabled: !!slug,
  });

export const useProduct = (slug?: string, enabled = !!slug) =>
  useQuery<Product>({
    queryKey: ["products", "slug", slug],
    queryFn: () => fetchProductBySlug(String(slug)),
    enabled,
    staleTime: 1000 * 60 * 10,
  });
