"use client";

import Image from "next/image";
import ProductModal from "@/components/ProductModal";
import type { Product } from "@/types/product";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  return (
    <ProductModal isOpen={Boolean(product)} onClose={onClose}>
      {product ? (
        <div className="detail-grid">
          <div className="detail-image-panel">
            <Image
              src={product.image}
              alt={product.title}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="detail-content-panel">
            <div className="modal-title-group">
              <h2>{product.title}</h2>
              <p className="detail-price">${product.price.toFixed(2)}</p>
            </div>
            <p className="detail-description">{product.description}</p>
            <button className="primary-button detail-cta" type="button">
              Add to Cart
            </button>
          </div>
        </div>
      ) : null}
    </ProductModal>
  );
}
