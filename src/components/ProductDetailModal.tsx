"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import SafeImage from "@/components/ui/SafeImage";
import QuantityStepper from "@/components/QuantityStepper";
import { CartIcon, EditIcon, TrashIcon } from "@/components/ui/Icons";
import { MAX_QUANTITY } from "@/hooks/useCart";
import { useRetainedValue } from "@/hooks/useRetainedValue";
import { formatDate, formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

interface ProductDetailModalProps {
  product: Product | null;
  quantityInCart: number;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductDetailModal({
  product,
  quantityInCart,
  onClose,
  onAddToCart,
  onEdit,
  onDelete,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  // Keep showing the last product while the modal animates out.
  const shown = useRetainedValue(product);
  const productId = product?.id;

  // Reset the stepper whenever a different product is opened.
  useEffect(() => setQuantity(1), [productId]);

  return (
    <Modal isOpen={Boolean(product)} onClose={onClose} labelledBy="detail-title" describedBy="detail-description" size="lg">
      {shown ? (
        <div className="detail-layout">
          <div className="detail-media">
            <SafeImage
              src={shown.image}
              alt={shown.title}
              fill
              sizes="(max-width: 880px) 100vw, 480px"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="detail-content">
            <span className="chip">{shown.category}</span>
            <h2 id="detail-title" className="detail-title">
              {shown.title}
            </h2>
            <p className="detail-price">{formatPrice(shown.price)}</p>
            <p id="detail-description" className="detail-description">
              {shown.description}
            </p>
            <p className="detail-meta">Added {formatDate(shown.createdAt)}</p>

            <div className="detail-purchase">
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                max={MAX_QUANTITY}
                label={`Quantity of ${shown.title}`}
              />
              <button
                type="button"
                className="button button--primary detail-add"
                onClick={() => onAddToCart(shown, quantity)}
                data-autofocus
              >
                <CartIcon size={18} />
                Add to cart · {formatPrice(shown.price * quantity)}
              </button>
            </div>
            {quantityInCart > 0 ? (
              <p className="detail-in-cart">
                {quantityInCart} already in your cart
              </p>
            ) : null}

            <div className="detail-admin">
              <button type="button" className="button button--ghost button--small" onClick={() => onEdit(shown)}>
                <EditIcon size={16} />
                Edit
              </button>
              <button
                type="button"
                className="button button--ghost-danger button--small"
                onClick={() => onDelete(shown)}
              >
                <TrashIcon size={16} />
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
