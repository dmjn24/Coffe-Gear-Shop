"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchMainCategories,
  fetchSubcategoriesBySlug,
  fetchCategoryBrands,
} from "@/lib/api/categories";
import { Category, Brand } from "@/types";

export const useMainCategories = () =>
  useQuery<Category[]>({
    queryKey: ["categories", "main"],
    queryFn: fetchMainCategories,
    staleTime: 1000 * 60 * 10,
  });

export const useSubcategories = (slug?: string, enabled = !!slug) =>
  useQuery<Category[]>({
    queryKey: ["categories", slug, "subcategories"],
    queryFn: () => fetchSubcategoriesBySlug(String(slug)),
    enabled,
    staleTime: 1000 * 60 * 10,
  });

export const useCategoryBrands = (slug?: string, enabled = !!slug) =>
  useQuery<Brand[]>({
    queryKey: ["brands", "category", slug],
    queryFn: ({ queryKey }) => fetchCategoryBrands(String(queryKey[2])),
    enabled,
    staleTime: 1000 * 60 * 10,
  });
