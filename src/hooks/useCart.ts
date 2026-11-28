"use client";

import { useCallback, useMemo } from "react";
import { isCartItemList, STORAGE_KEYS } from "@/lib/storage";
import type { CartItem, CartLine, Product } from "@/types/product";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export const MAX_QUANTITY = 99;

const clampQuantity = (quantity: number) =>
  Math.max(1, Math.min(MAX_QUANTITY, Math.round(quantity)));

/**
 * Cart persisted to localStorage. Only product ids and quantities are stored;
 * lines are joined with the live product list so edits (price, title, image)
 * show up in the cart immediately.
 */
export function useCart(products: Product[]) {
  const [items, setItems] = useLocalStorage<CartItem[]>(STORAGE_KEYS.cart, [], isCartItemList);

  const lines = useMemo<CartLine[]>(() => {
    const byId = new Map(products.map((product) => [product.id, product]));
    return items.flatMap((item) => {
      const product = byId.get(item.productId);
      return product ? [{ ...item, product, lineTotal: product.price * item.quantity }] : [];
    });
  }, [items, products]);

  const itemCount = useMemo(() => lines.reduce((sum, line) => sum + line.quantity, 0), [lines]);
  const subtotal = useMemo(() => lines.reduce((sum, line) => sum + line.lineTotal, 0), [lines]);

  const addItem = useCallback(
    (productId: string, quantity = 1) => {
      setItems((current) => {
        const existing = current.find((item) => item.productId === productId);
        if (!existing) return [...current, { productId, quantity: clampQuantity(quantity) }];
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
            : item,
        );
      });
    },
    [setItems],
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      setItems((current) =>
        current.map((item) =>
          item.productId === productId ? { ...item, quantity: clampQuantity(quantity) } : item,
        ),
      );
    },
    [setItems],
  );

  const removeItem = useCallback(
    (productId: string) => {
      setItems((current) => current.filter((item) => item.productId !== productId));
    },
    [setItems],
  );

  const restoreItem = useCallback(
    (item: CartItem) => {
      setItems((current) =>
        current.some((existing) => existing.productId === item.productId)
          ? current
          : [...current, item],
      );
    },
    [setItems],
  );

  const clear = useCallback(() => setItems([]), [setItems]);

  const getItem = useCallback(
    (productId: string) => items.find((item) => item.productId === productId),
    [items],
  );

  return {
    lines,
    itemCount,
    subtotal,
    addItem,
    setQuantity,
    removeItem,
    restoreItem,
    clear,
    getItem,
  };
}
