"use client";

import { useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import SafeImage from "@/components/ui/SafeImage";
import { CartIcon, CheckIcon, EditIcon, TrashIcon } from "@/components/ui/Icons";
import { useCanHover } from "@/hooks/useCanHover";
import { isNewProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  /** Load the image eagerly for the first row of cards. */
  priority?: boolean;
  onOpen: () => void;
  onAddToCart: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const SPRING = { stiffness: 220, damping: 20, mass: 0.6 };

export default function ProductCard({
  product,
  quantityInCart,
  priority = false,
  onOpen,
  onAddToCart,
  onEdit,
  onDelete,
}: ProductCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const canHover = useCanHover();
  // The 3D tilt only makes sense with a mouse, and is skipped for reduced motion.
  const tiltEnabled = canHover && !prefersReducedMotion;

  // Pointer position relative to the card centre, in the range [-0.5, 0.5].
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), SPRING);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), SPRING);
  const imageX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), SPRING);
  const imageY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-10, 10]), SPRING);

  const glareX = useTransform(pointerX, [-0.5, 0.5], [10, 90]);
  const glareY = useTransform(pointerY, [-0.5, 0.5], [10, 90]);
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 30 });
  const glareBackground = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.38), transparent 65%)`;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
    glareOpacity.set(1);
  }

  function handleMouseLeave() {
    pointerX.set(0);
    pointerY.set(0);
    glareOpacity.set(0);
  }

  const isNew = isNewProduct(product);
  const inCart = quantityInCart > 0;

  return (
    <motion.article
      ref={cardRef}
      className="product-card"
      onMouseMove={tiltEnabled ? handleMouseMove : undefined}
      onMouseLeave={tiltEnabled ? handleMouseLeave : undefined}
      whileHover={canHover ? { y: -6 } : undefined}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={tiltEnabled ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
    >
      {tiltEnabled ? (
        <motion.span
          className="product-card-glare"
          aria-hidden="true"
          style={{ background: glareBackground, opacity: glareOpacity }}
        />
      ) : null}

      <div className="product-media">
        <motion.div
          className={`product-media-inner${tiltEnabled ? " product-media-inner--parallax" : ""}`}
          style={tiltEnabled ? { x: imageX, y: imageY } : undefined}
        >
          <SafeImage
            src={product.image}
            alt=""
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
            className="product-image"
          />
        </motion.div>

        <div className="product-badges">
          <span className="chip chip--floating">{product.category}</span>
          {isNew ? <span className="chip chip--new">New</span> : null}
        </div>

        <div className="product-admin">
          <button
            type="button"
            className="icon-button icon-button--glass"
            onClick={onEdit}
            aria-label={`Edit ${product.title}`}
            title="Edit"
          >
            <EditIcon size={16} />
          </button>
          <button
            type="button"
            className="icon-button icon-button--glass icon-button--danger"
            onClick={onDelete}
            aria-label={`Delete ${product.title}`}
            title="Delete"
          >
            <TrashIcon size={16} />
          </button>
        </div>
      </div>

      <div className="product-body">
        <h3 className="product-title">
          {/* Stretched button: its ::after covers the card so the whole card opens details. */}
          <button type="button" className="product-open" onClick={onOpen}>
            {product.title}
          </button>
        </h3>
        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <motion.button
            type="button"
            className={`button button--small ${inCart ? "button--success" : "button--primary"}`}
            onClick={onAddToCart}
            whileTap={{ scale: 0.94 }}
            aria-label={
              inCart
                ? `Add another ${product.title} to cart (${quantityInCart} in cart)`
                : `Add ${product.title} to cart`
            }
          >
            {inCart ? <CheckIcon size={16} /> : <CartIcon size={16} />}
            <span>{inCart ? `In cart · ${quantityInCart}` : "Add to cart"}</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
