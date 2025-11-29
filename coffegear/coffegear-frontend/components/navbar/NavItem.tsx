"use client";

import { useState } from "react";
import NavbarDropdown from "@/components/navbar/NavDropdown";
import { useSubcategories } from "@/hooks/useCategories";
import { useFeaturedProduct } from "@/hooks/useProducts";
import { useBrands } from "@/hooks/useBrands";
import { Category } from "@/types";

interface Props {
  category: Category;
}

export default function NavItem({ category }: Props) {
  const [hovered, setHovered] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | undefined>(undefined);

  const { data: fetchedSubs } = useSubcategories(
    category.slug,
    hovered && !category.children?.length
  );

  const subcategories = category.children?.length
    ? category.children
    : fetchedSubs ?? [];

  const dropdownItems = subcategories.map((sub) => ({
    label: sub.name,
    href: `/categories/${sub.slug}`,
    slug: sub.slug,
  }));

  const firstSlug = subcategories[0]?.slug || category.slug;

  const { data: featuredProduct } = useFeaturedProduct(activeSlug || firstSlug);

  const { data: brands, isLoading: brandsLoading } = useBrands();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setActiveSlug(undefined);
      }}
    >
      <NavbarDropdown
        label={category.name}
        href={`/categories/${category.slug}`}
        items={dropdownItems}
        featuredProduct={featuredProduct}
        brands={brands}
        brandsLoading={brandsLoading}
        onSubHover={(slug) => setActiveSlug(slug)}
      />
    </div>
  );
}
