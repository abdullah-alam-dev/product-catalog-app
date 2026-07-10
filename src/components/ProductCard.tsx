"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <motion.button
      type="button"
      className="product-card"
      onClick={onClick}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
    >
      <span className="product-badge">NEW</span>
      <div className="product-image-wrapper">
        <Image
          src={product.image}
          alt={product.title}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 33vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>
      <div className="product-card-body">
        <div className="product-card-header">
          <h3>{product.title}</h3>
          <span className="product-price">${product.price.toFixed(2)}</span>
        </div>
        <p className="product-description">
          {product.description.length > 110
            ? `${product.description.slice(0, 110).trim()}...`
            : product.description}
        </p>
        <span className="product-view-hint">View details →</span>
      </div>
    </motion.button>
  );
}
