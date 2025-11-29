import Link from "next/link";
import { Category } from "@/types";

export function CategoryLink({
  cat,
  activeSlug,
}: {
  cat: Category;
  activeSlug: string;
}) {
  const isActive = activeSlug === cat.slug;

  return (
    <div>
      <Link
        href={`/categories/${cat.slug}`}
        className={`block px-2 py-1 rounded ${
          isActive
            ? "bg-black text-white font-semibold"
            : "hover:bg-gray-100 text-gray-700"
        }`}
      >
        {cat.name}
      </Link>

      {cat.children && cat.children.length > 0 && (
        <ul className="ml-4 mt-1 space-y-1 border-l pl-3">
          {cat.children.map((child) => (
            <li key={child.id}>
              <CategoryLink cat={child} activeSlug={activeSlug} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
