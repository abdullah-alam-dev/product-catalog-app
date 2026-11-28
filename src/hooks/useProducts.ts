"use client";

import { useCallback } from "react";
import { SAMPLE_PRODUCTS } from "@/data/sampleProducts";
import { createId } from "@/lib/id";
import { isProductList, STORAGE_KEYS } from "@/lib/storage";
import type { Product, ProductInput } from "@/types/product";
import { useLocalStorage } from "@/hooks/useLocalStorage";

/** Product catalog persisted to localStorage, seeded with sample products on first visit. */
export function useProducts() {
  const [products, setProducts, hydrated] = useLocalStorage<Product[]>(
    STORAGE_KEYS.products,
    SAMPLE_PRODUCTS,
    isProductList,
  );

  const addProduct = useCallback(
    (input: ProductInput): Product => {
      const product: Product = { ...input, id: createId(), createdAt: Date.now() };
      setProducts((current) => [product, ...current]);
      return product;
    },
    [setProducts],
  );

  const updateProduct = useCallback(
    (id: string, input: ProductInput) => {
      setProducts((current) =>
        current.map((product) => (product.id === id ? { ...product, ...input } : product)),
      );
    },
    [setProducts],
  );

  const removeProduct = useCallback(
    (id: string) => {
      setProducts((current) => current.filter((product) => product.id !== id));
    },
    [setProducts],
  );

  /** Puts a deleted product back at its previous position (used by "Undo"). */
  const restoreProduct = useCallback(
    (product: Product, index: number) => {
      setProducts((current) => {
        if (current.some((item) => item.id === product.id)) return current;
        const next = [...current];
        next.splice(Math.min(index, next.length), 0, product);
        return next;
      });
    },
    [setProducts],
  );

  const resetToSamples = useCallback(() => setProducts(SAMPLE_PRODUCTS), [setProducts]);

  return {
    products,
    hydrated,
    addProduct,
    updateProduct,
    removeProduct,
    restoreProduct,
    resetToSamples,
  };
}
