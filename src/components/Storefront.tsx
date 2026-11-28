"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import CartDrawer from "@/components/CartDrawer";
import CatalogToolbar from "@/components/CatalogToolbar";
import ConfirmDialog from "@/components/ConfirmDialog";
import EmptyState from "@/components/EmptyState";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import ProductForm from "@/components/ProductForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Modal from "@/components/ui/Modal";
import { BagIcon, PlusIcon, RefreshIcon, SearchIcon } from "@/components/ui/Icons";
import { useToast } from "@/components/ui/Toast";
import { useCart } from "@/hooks/useCart";
import { isAnyDialogOpen } from "@/hooks/useDialog";
import { useProducts } from "@/hooks/useProducts";
import { useRetainedValue } from "@/hooks/useRetainedValue";
import { filterAndSortProducts } from "@/lib/catalog";
import { pluralize } from "@/lib/format";
import {
  CATEGORIES,
  type CartLine,
  type CategoryFilter,
  type Product,
  type ProductInput,
  type SortOption,
} from "@/types/product";

type FormState = { mode: "add" } | { mode: "edit"; product: Product } | null;

const SKELETON_COUNT = 8;

export default function Storefront() {
  const { products, hydrated, addProduct, updateProduct, removeProduct, restoreProduct, resetToSamples } =
    useProducts();
  const cart = useCart(products);
  const { toast, clear: clearToasts } = useToast();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [sort, setSort] = useState<SortOption>("newest");

  const [formState, setFormState] = useState<FormState>(null);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);

  // Modals keep their last content while animating out.
  const shownForm = useRetainedValue(formState);
  const shownDeleteTarget = useRetainedValue(deleteTarget);

  // Derive the open product from the list so edits show up immediately.
  const detailProduct = useMemo(
    () => products.find((product) => product.id === detailId) ?? null,
    [products, detailId],
  );

  const visibleProducts = useMemo(
    () => filterAndSortProducts(products, { query, category, sort }),
    [products, query, category, sort],
  );

  const categoryCounts = useMemo(() => {
    const counts = { All: products.length } as Record<CategoryFilter, number>;
    CATEGORIES.forEach((name) => {
      counts[name] = products.filter((product) => product.category === name).length;
    });
    return counts;
  }, [products]);

  const usedCategoryCount = CATEGORIES.filter((name) => categoryCounts[name] > 0).length;
  const hasActiveFilters = query.trim() !== "" || category !== "All";

  // Press "/" anywhere to jump to search.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable='true']") || isAnyDialogOpen()) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openCart = () => {
    // The drawer shows the cart state, so earlier "added to cart" toasts are redundant.
    clearToasts();
    setIsCartOpen(true);
  };

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    cart.addItem(product.id, quantity);
    toast({
      message: "Added to cart",
      description: quantity > 1 ? `${quantity} × ${product.title}` : product.title,
      action: { label: "View cart", onClick: openCart },
      duration: 3500,
    });
  };

  const handleFormSubmit = (input: ProductInput) => {
    if (formState?.mode === "edit") {
      updateProduct(formState.product.id, input);
      toast({ message: "Product updated", description: input.title });
    } else {
      addProduct(input);
      // Make sure the new product is visible.
      setSort("newest");
      if (category !== "All" && category !== input.category) setCategory("All");
      setQuery("");
      toast({ message: "Product added", description: `${input.title} is now in the catalog.` });
    }
    setFormState(null);
  };

  const openEdit = (product: Product) => {
    setDetailId(null);
    setFormState({ mode: "edit", product });
  };

  const requestDelete = (product: Product) => {
    setDetailId(null);
    setDeleteTarget(product);
  };

  const confirmDelete = () => {
    const product = deleteTarget;
    if (!product) return;
    const index = products.findIndex((item) => item.id === product.id);
    const cartItem = cart.getItem(product.id);

    removeProduct(product.id);
    if (cartItem) cart.removeItem(product.id);
    setDeleteTarget(null);

    toast({
      variant: "danger",
      message: "Product deleted",
      description: product.title,
      action: {
        label: "Undo",
        onClick: () => {
          restoreProduct(product, index);
          if (cartItem) cart.restoreItem(cartItem);
          toast({ variant: "info", message: "Product restored", description: product.title });
        },
      },
    });
  };

  const handleRemoveLine = (line: CartLine) => {
    cart.removeItem(line.productId);
    toast({
      variant: "info",
      message: "Removed from cart",
      description: line.product.title,
      action: {
        label: "Undo",
        onClick: () => cart.restoreItem({ productId: line.productId, quantity: line.quantity }),
      },
    });
  };

  const handleRestoreSamples = () => {
    resetToSamples();
    clearFilters();
    toast({ variant: "info", message: "Sample products restored" });
  };

  const resultSummary = !hydrated
    ? "Loading your catalog..."
    : hasActiveFilters
      ? `Showing ${visibleProducts.length} of ${pluralize(products.length, "product")}`
      : `${pluralize(products.length, "product")} in the catalog`;

  return (
    <>
      <SiteHeader
        cartCount={cart.itemCount}
        onAddProduct={() => setFormState({ mode: "add" })}
        onOpenCart={openCart}
      />

      <main id="top" className="container page">
        <Hero
          productCount={hydrated ? products.length : null}
          categoryCount={hydrated ? usedCategoryCount : null}
          onAddProduct={() => setFormState({ mode: "add" })}
        />

        <section id="catalog" className="catalog" aria-labelledby="catalog-title">
          <div className="section-heading">
            <div>
              <h2 id="catalog-title">Catalog</h2>
              <p className="section-subtitle" aria-live="polite">
                {resultSummary}
              </p>
            </div>
            {hasActiveFilters ? (
              <button type="button" className="link-button" onClick={clearFilters}>
                Clear filters
              </button>
            ) : null}
          </div>

          <CatalogToolbar
            ref={searchRef}
            query={query}
            category={category}
            sort={sort}
            categoryCounts={categoryCounts}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
            onSortChange={setSort}
          />

          {!hydrated ? (
            <div className="product-grid" aria-hidden="true">
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <div key={index} className="skeleton-card">
                  <div className="skeleton skeleton-media" />
                  <div className="skeleton-body">
                    <div className="skeleton skeleton-line skeleton-line--title" />
                    <div className="skeleton skeleton-line" />
                    <div className="skeleton skeleton-line skeleton-line--short" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              {products.length === 0 ? (
                <EmptyState
                  key="empty-catalog"
                  icon={<BagIcon size={30} />}
                  title="Your catalog is empty"
                  description="Add your first product or bring back the sample collection to explore the store."
                  actions={
                    <>
                      <button type="button" className="button button--primary" onClick={() => setFormState({ mode: "add" })}>
                        <PlusIcon size={16} />
                        Add a product
                      </button>
                      <button type="button" className="button button--ghost" onClick={handleRestoreSamples}>
                        <RefreshIcon size={16} />
                        Restore samples
                      </button>
                    </>
                  }
                />
              ) : visibleProducts.length === 0 ? (
                <EmptyState
                  key="no-results"
                  icon={<SearchIcon size={30} />}
                  title="No products match your filters"
                  description={
                    query.trim() ? (
                      <>
                        Nothing found for <strong>&ldquo;{query.trim()}&rdquo;</strong>
                        {category !== "All" ? ` in ${category}` : ""}. Try a different search or category.
                      </>
                    ) : (
                      `There are no products in ${category} yet.`
                    )
                  }
                  actions={
                    <button type="button" className="button button--ghost" onClick={clearFilters}>
                      Clear filters
                    </button>
                  }
                />
              ) : (
                <motion.ul key="grid" className="product-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visibleProducts.map((product, index) => (
                      <motion.li
                        key={product.id}
                        layout
                        className="product-grid-item"
                        initial={{ opacity: 0, y: 24, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.18 } }}
                        transition={{ duration: 0.35, delay: Math.min(index, 8) * 0.04, ease: "easeOut" }}
                      >
                        <ProductCard
                          product={product}
                          priority={index < 4}
                          quantityInCart={cart.getItem(product.id)?.quantity ?? 0}
                          onOpen={() => setDetailId(product.id)}
                          onAddToCart={() => handleAddToCart(product)}
                          onEdit={() => openEdit(product)}
                          onDelete={() => requestDelete(product)}
                        />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </AnimatePresence>
          )}
        </section>
      </main>

      <SiteFooter />

      <Modal
        isOpen={formState !== null}
        onClose={() => setFormState(null)}
        labelledBy="form-title"
        describedBy="form-subtitle"
        size="lg"
      >
        <div className="modal-heading">
          <h2 id="form-title">{shownForm?.mode === "edit" ? "Edit product" : "Add a new product"}</h2>
          <p id="form-subtitle">
            {shownForm?.mode === "edit"
              ? "Update the details below. Changes are saved to this browser."
              : "Fill in the details below. Everything is validated as you type."}
          </p>
        </div>
        <ProductForm
          key={shownForm?.mode === "edit" ? shownForm.product.id : "new"}
          product={shownForm?.mode === "edit" ? shownForm.product : null}
          onSubmit={handleFormSubmit}
          onCancel={() => setFormState(null)}
        />
      </Modal>

      <ProductDetailModal
        product={detailProduct}
        quantityInCart={detailProduct ? (cart.getItem(detailProduct.id)?.quantity ?? 0) : 0}
        onClose={() => setDetailId(null)}
        onAddToCart={(product, quantity) => {
          handleAddToCart(product, quantity);
          setDetailId(null);
        }}
        onEdit={openEdit}
        onDelete={requestDelete}
      />

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title={`Delete "${shownDeleteTarget?.title ?? ""}"?`}
        message="It will be removed from the catalog and from your cart. You can undo this right after."
        confirmLabel="Delete product"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        lines={cart.lines}
        itemCount={cart.itemCount}
        subtotal={cart.subtotal}
        onClose={() => setIsCartOpen(false)}
        onQuantityChange={cart.setQuantity}
        onRemove={handleRemoveLine}
        onCheckout={cart.clear}
      />
    </>
  );
}
