"use client";

import { use } from "react";
import SidebarFilters from "@/components/layout/SidebarFilters";
import CategoryProductsGrid from "@/components/categories/CategoryProductsGrid";
import { useProductsByCategory } from "@/hooks/useProducts";
import { useMainCategories, useCategoryBrands } from "@/hooks/useCategories";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function CategoryPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(props.params);
  const [filters, setFilters] = useState<Record<string, any>>({});

  const {
    data: products,
    isLoading,
    error,
  } = useProductsByCategory(slug, filters);

  const { data: mainCategories } = useMainCategories();
  const { data: brands } = useCategoryBrands(slug);

  if (error) return <p className="p-8">Failed to load products.</p>;

  return (
    <>
      <Navbar />
      <main className="flex">
        <aside className="hidden lg:block xl:w-80 lg:w-66 top-0 left-0 overflow-y-auto p-8 bg-white border-r">
          <SidebarFilters
            slug={slug}
            categories={mainCategories ?? []}
            brands={brands ?? []}
            onFilterChange={setFilters}
          />
        </aside>

        <section className="flex-1 p-8">
          <h1 className="text-3xl font-bold mb-6 capitalize">
            {slug.replace("-", " ")}
          </h1>
          <CategoryProductsGrid products={products ?? []} loading={isLoading} />
        </section>
      </main>
      <Footer />
    </>
  );
}
