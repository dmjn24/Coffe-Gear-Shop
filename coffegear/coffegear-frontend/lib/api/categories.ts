import api from "../api";
import { Category, Brand } from "@/types";

export const fetchMainCategories = async (): Promise<Category[]> => {
  const { data } = await api.get("/categories/main");
  return data.data ?? data;
};

export const fetchSubcategoriesBySlug = async (
  slug: string
): Promise<Category[]> => {
  const { data } = await api.get(`/categories/${slug}/subcategories`);
  return data.subcategories ?? data;
};

export const fetchCategoryBrands = async (slug: string): Promise<Brand[]> => {
  const { data } = await api.get(`/categories/${slug}/brands`);
  return data.brands ?? data;
};
