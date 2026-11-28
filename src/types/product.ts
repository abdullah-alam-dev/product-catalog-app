export const CATEGORIES = ["Electronics", "Fashion", "Accessories", "Home", "Beauty"] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
  category: Category;
  /** Unix timestamp (ms) used for "Newest" sorting and the "New" badge. */
  createdAt: number;
}

/** Everything the form edits. `id` and `createdAt` are managed by the store. */
export type ProductInput = Omit<Product, "id" | "createdAt">;

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartLine extends CartItem {
  product: Product;
  lineTotal: number;
}

export type SortOption = "newest" | "price-asc" | "price-desc" | "name";

export type CategoryFilter = Category | "All";
