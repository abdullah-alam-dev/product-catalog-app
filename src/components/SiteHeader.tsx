"use client";

import { motion } from "framer-motion";
import { BagIcon, CartIcon, GitHubIcon, PlusIcon } from "@/components/ui/Icons";
import { pluralize } from "@/lib/format";
import { SITE } from "@/lib/site";

interface SiteHeaderProps {
  cartCount: number;
  onAddProduct: () => void;
  onOpenCart: () => void;
}

export default function SiteHeader({ cartCount, onAddProduct, onOpenCart }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a className="brand" href="#top" aria-label="Nova Market home">
          <span className="brand-mark" aria-hidden="true">
            <BagIcon size={18} strokeWidth={2.4} />
          </span>
          <span className="brand-name">
            Nova<span>Market</span>
          </span>
        </a>

        <div className="header-actions">
          <a
            className="icon-button icon-button--subtle header-github"
            href={SITE.repoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="View source on GitHub"
            title="View source on GitHub"
          >
            <GitHubIcon size={20} />
          </a>
          <button type="button" className="button button--ghost button--small header-add" onClick={onAddProduct}>
            <PlusIcon size={16} />
            <span>Add product</span>
          </button>
          <button
            type="button"
            className="cart-button"
            onClick={onOpenCart}
            aria-label={`Open cart (${pluralize(cartCount, "item")})`}
          >
            <CartIcon size={20} />
            <span className="cart-button-label">Cart</span>
            {cartCount > 0 ? (
              <motion.span
                key={cartCount}
                className="cart-badge"
                initial={{ scale: 1.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
                aria-hidden="true"
              >
                {cartCount > 99 ? "99+" : cartCount}
              </motion.span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}
