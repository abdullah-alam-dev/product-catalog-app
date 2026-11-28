"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Modal from "@/components/ui/Modal";
import SafeImage from "@/components/ui/SafeImage";
import QuantityStepper from "@/components/QuantityStepper";
import { BagIcon, CheckIcon, TrashIcon } from "@/components/ui/Icons";
import { MAX_QUANTITY } from "@/hooks/useCart";
import { formatPrice, pluralize } from "@/lib/format";
import type { CartLine } from "@/types/product";

interface CartDrawerProps {
  isOpen: boolean;
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  onClose: () => void;
  onQuantityChange: (productId: string, quantity: number) => void;
  onRemove: (line: CartLine) => void;
  /** Called once the (simulated) checkout succeeds. Should empty the cart. */
  onCheckout: () => void;
}

type Phase =
  | { status: "cart" }
  | { status: "processing" }
  | { status: "success"; orderNumber: string; total: number; count: number };

const CHECKOUT_DELAY_MS = 1100;

export default function CartDrawer({
  isOpen,
  lines,
  itemCount,
  subtotal,
  onClose,
  onQuantityChange,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const [phase, setPhase] = useState<Phase>({ status: "cart" });
  const timer = useRef<number>();

  // Start from the cart view every time the drawer opens.
  useEffect(() => {
    if (isOpen) setPhase({ status: "cart" });
  }, [isOpen]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const isEmpty = lines.length === 0;
  const contentRef = useRef<HTMLDivElement>(null);

  // When the focused control disappears (last item removed, checkout finished),
  // move focus to the primary action of the new view instead of losing it.
  useEffect(() => {
    if (!isOpen) return;
    const active = document.activeElement;
    if (!active || active === document.body || !contentRef.current?.contains(active)) {
      contentRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    }
  }, [isOpen, isEmpty, phase.status]);

  const handleCheckout = () => {
    const snapshot = { total: subtotal, count: itemCount };
    setPhase({ status: "processing" });
    timer.current = window.setTimeout(() => {
      const orderNumber = `NV-${Math.floor(100000 + Math.random() * 900000)}`;
      onCheckout();
      setPhase({ status: "success", orderNumber, ...snapshot });
    }, CHECKOUT_DELAY_MS);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} labelledBy="cart-title" variant="drawer" className="cart">
      <div ref={contentRef} className="cart-inner">
        <header className="cart-header">
          <h2 id="cart-title" className="cart-title">
            Your cart
            {itemCount > 0 && phase.status !== "success" ? (
              <span className="cart-title-count">{pluralize(itemCount, "item")}</span>
            ) : null}
          </h2>
        </header>

        {phase.status === "success" ? (
          <motion.div
            className="cart-state cart-success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <motion.span
              className="success-badge"
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
            >
              <CheckIcon size={34} strokeWidth={2.6} />
            </motion.span>
            <h3>Order placed!</h3>
            <p>
              Thanks for shopping. Your order <strong>{phase.orderNumber}</strong> for{" "}
              {pluralize(phase.count, "item")} ({formatPrice(phase.total)}) is confirmed.
            </p>
            <p className="cart-demo-note">This is a demo, so no payment was taken and nothing will ship.</p>
            <button type="button" className="button button--primary" onClick={onClose} data-autofocus>
              Continue shopping
            </button>
          </motion.div>
        ) : isEmpty ? (
          <div className="cart-state">
            <span className="empty-icon" aria-hidden="true">
              <BagIcon size={30} />
            </span>
            <h3>Your cart is empty</h3>
            <p>Add a few products and they will show up here.</p>
            <button type="button" className="button button--primary" onClick={onClose} data-autofocus>
              Browse products
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-lines" aria-label="Cart items">
              <AnimatePresence initial={false}>
                {lines.map((line) => (
                  <motion.li
                    key={line.productId}
                    layout
                    className="cart-line"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40, height: 0, paddingTop: 0, paddingBottom: 0, marginBottom: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="cart-line-thumb">
                      <SafeImage src={line.product.image} alt="" fill sizes="72px" style={{ objectFit: "cover" }} />
                    </div>
                    <div className="cart-line-info">
                      <p className="cart-line-title">{line.product.title}</p>
                      <p className="cart-line-unit">{formatPrice(line.product.price)} each</p>
                      <QuantityStepper
                        size="sm"
                        value={line.quantity}
                        max={MAX_QUANTITY}
                        onChange={(quantity) => onQuantityChange(line.productId, quantity)}
                        label={`Quantity of ${line.product.title}`}
                      />
                    </div>
                    <div className="cart-line-side">
                      <p className="cart-line-total">{formatPrice(line.lineTotal)}</p>
                      <button
                        type="button"
                        className="icon-button icon-button--subtle"
                        onClick={() => onRemove(line)}
                        aria-label={`Remove ${line.product.title} from cart`}
                      >
                        <TrashIcon size={16} />
                      </button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <footer className="cart-footer">
              <dl className="cart-summary">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div>
                  <dt>Shipping</dt>
                  <dd className="cart-free">Free</dd>
                </div>
                <div className="cart-summary-total">
                  <dt>Total</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
              </dl>
              <button
                type="button"
                className="button button--primary button--block"
                onClick={handleCheckout}
                disabled={phase.status === "processing"}
                aria-busy={phase.status === "processing"}
              >
                {phase.status === "processing" ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Placing order...
                  </>
                ) : (
                  <>Checkout · {formatPrice(subtotal)}</>
                )}
              </button>
              <p className="cart-demo-note">Demo checkout. No payment details required.</p>
            </footer>
          </>
        )}
      </div>
    </Modal>
  );
}
