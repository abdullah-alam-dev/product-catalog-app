"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import ProductForm from "@/components/ProductForm";
import ProductDetailModal from "@/components/ProductDetailModal";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddProduct = (newProduct: Omit<Product, "id">) => {
    setProducts((current) => [
      {
        ...newProduct,
        id: Date.now().toString(),
      },
      ...current,
    ]);
    setIsAddOpen(false);
  };

  const handleCardClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeDetail = () => setSelectedProduct(null);

  const productCountMessage = useMemo(() => {
    if (products.length === 0) {
      return "No products yet. Add the first item to start your shop.";
    }
    return `Showing ${products.length} product${products.length > 1 ? "s" : ""}.`;
  }, [products.length]);

  return (
    <main className="page-shell">
      <motion.section
        className="hero-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <div>
          <p className="eyebrow">Client-only storefront</p>
          <h1>Build your product catalog in the browser.</h1>
          <p className="hero-copy">
            Add products, preview cards, and inspect details with animated modal
            interactions. No backend required.
          </p>
        </div>
        <button className="primary-button" onClick={() => setIsAddOpen(true)}>
          Add Product
        </button>
      </motion.section>

      <section className="content-section">
        <div className="section-header">
          <h2>Products</h2>
          <p className="section-copy">{productCountMessage}</p>
        </div>

        <AnimatePresence mode="popLayout">
          {products.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="empty-state"
            >
              <p>When you add a product, it will appear here as a responsive card.</p>
              <p>Use the button above to get started.</p>
            </motion.div>
          ) : (
            <div className="product-grid">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                  className="product-card-wrapper"
                  layout
                >
                  <ProductCard
                    product={product}
                    onClick={() => handleCardClick(product)}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </section>

      <ProductModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)}>
        <div className="modal-title-group">
          <h2>Add New Product</h2>
          <p>Enter product details to add it to the catalog.</p>
        </div>
        <ProductForm onSubmit={handleAddProduct} onCancel={() => setIsAddOpen(false)} />
      </ProductModal>

      <ProductDetailModal
        product={selectedProduct}
        onClose={closeDetail}
      />
    </main>
  );
}
