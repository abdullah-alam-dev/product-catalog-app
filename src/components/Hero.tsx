"use client";

import { motion } from "framer-motion";
import SafeImage from "@/components/ui/SafeImage";
import { PlusIcon } from "@/components/ui/Icons";
import { SAMPLE_PRODUCTS } from "@/data/sampleProducts";
import { formatPrice } from "@/lib/format";

interface HeroProps {
  productCount: number | null;
  categoryCount: number | null;
  onAddProduct: () => void;
}

// Three sample shots for the decorative collage.
const COLLAGE = [SAMPLE_PRODUCTS[0], SAMPLE_PRODUCTS[1], SAMPLE_PRODUCTS[2]];

export default function Hero({ productCount, categoryCount, onAddProduct }: HeroProps) {
  return (
    <motion.section
      className="hero"
      aria-labelledby="hero-title"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="hero-copy">
        <p className="eyebrow">Client-side storefront</p>
        <h1 id="hero-title">
          Curate your catalog. <span className="gradient-text">Shop it instantly.</span>
        </h1>
        <p className="hero-lead">
          Add, edit and organise products with validated forms, then browse, filter and fill a cart.
          Everything runs in your browser and is saved locally, no backend required.
        </p>
        <div className="hero-actions">
          <button type="button" className="button button--primary button--large" onClick={onAddProduct}>
            <PlusIcon size={18} />
            Add a product
          </button>
          <a className="button button--ghost button--large" href="#catalog">
            Browse catalog
          </a>
        </div>
        <dl className="hero-stats">
          <div>
            <dt>Products</dt>
            <dd>{productCount ?? "–"}</dd>
          </div>
          <div>
            <dt>Categories</dt>
            <dd>{categoryCount ?? "–"}</dd>
          </div>
          <div>
            <dt>Client-side</dt>
            <dd>100%</dd>
          </div>
        </dl>
      </div>

      <div className="hero-collage" aria-hidden="true">
        {COLLAGE.map((product, index) => (
          <motion.div
            key={product.id}
            className={`collage-card collage-card--${index + 1}`}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: [-6, 4, -2][index] }}
            transition={{ duration: 0.7, delay: 0.15 + index * 0.12, ease: "easeOut" }}
          >
            <div className="collage-media">
              <SafeImage src={product.image} alt="" fill priority sizes="240px" style={{ objectFit: "cover" }} />
            </div>
            <div className="collage-caption">
              <span>{product.title}</span>
              <strong>{formatPrice(product.price)}</strong>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
