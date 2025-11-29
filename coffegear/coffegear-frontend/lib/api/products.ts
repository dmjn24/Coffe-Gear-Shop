import api from "../api";
import { Product } from "@/types";

export const fetchFeaturedProduct = async (slug: string) => {
  const { data } = await api.get(`/products/featured/${slug}`);
  return data.data || data;
};

export const fetchProductsByCategorySlug = async (
  slug: string,
  filters?: Record<string, any>
): Promise<Product[]> => {
  const { data } = await api.get(`/categories/${slug}/products/filter`, {
    params: filters,
  });

  // Handle different response structures
  if (data.data) return data.data; // paginated
  if (data.products) return data.products; // custom wrapper
  return data; // raw array
};

export const fetchProductBySlug = async (slug: string): Promise<Product> => {
  const { data } = await api.get(`/products/slug/${slug}`);
  return data.product ?? data;
};
