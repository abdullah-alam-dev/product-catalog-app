import type { CategoryFilter, Product, SortOption } from "@/types/product";

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

const NEW_PRODUCT_WINDOW_MS = 1000 * 60 * 60 * 24 * 7;

export const isNewProduct = (product: Product, now = Date.now()) =>
  now - product.createdAt < NEW_PRODUCT_WINDOW_MS;

const comparators: Record<SortOption, (a: Product, b: Product) => number> = {
  newest: (a, b) => b.createdAt - a.createdAt,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  name: (a, b) => a.title.localeCompare(b.title),
};

export function filterAndSortProducts(
  products: Product[],
  { query, category, sort }: { query: string; category: CategoryFilter; sort: SortOption },
): Product[] {
  const needle = query.trim().toLowerCase();

  return products
    .filter((product) => category === "All" || product.category === category)
    .filter((product) => {
      if (!needle) return true;
      return [product.title, product.description, product.category].some((field) =>
        field.toLowerCase().includes(needle),
      );
    })
    .sort(comparators[sort]);
}
