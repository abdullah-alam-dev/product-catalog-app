import { CATEGORIES, type CartItem, type Product } from "@/types/product";

export const STORAGE_KEYS = {
  products: "product-catalog:products:v1",
  cart: "product-catalog:cart:v1",
} as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export function isProductList(value: unknown): value is Product[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        isRecord(item) &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        typeof item.price === "number" &&
        typeof item.description === "string" &&
        typeof item.image === "string" &&
        typeof item.createdAt === "number" &&
        (CATEGORIES as readonly unknown[]).includes(item.category),
    )
  );
}

export function isCartItemList(value: unknown): value is CartItem[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        isRecord(item) &&
        typeof item.productId === "string" &&
        typeof item.quantity === "number" &&
        item.quantity > 0,
    )
  );
}
