"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useDialog } from "@/hooks/useDialog";
import { CloseIcon } from "@/components/ui/Icons";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** id of the element that names the dialog (usually its heading). */
  labelledBy: string;
  describedBy?: string;
  children: ReactNode;
  /** `dialog` is a centred card, `drawer` slides in from the right edge. */
  variant?: "dialog" | "drawer";
  size?: "sm" | "md" | "lg";
  role?: "dialog" | "alertdialog";
  className?: string;
  hideCloseButton?: boolean;
}

const panelVariants: Record<"dialog" | "drawer", Variants> = {
  dialog: {
    hidden: { opacity: 0, scale: 0.94, y: 24 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
  drawer: {
    hidden: { x: "100%" },
    visible: { x: 0 },
  },
};

export default function Modal({
  isOpen,
  onClose,
  labelledBy,
  describedBy,
  children,
  variant = "dialog",
  size = "md",
  role = "dialog",
  className = "",
  hideCloseButton = false,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useDialog(panelRef, isOpen && mounted, onClose);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className={`overlay overlay--${variant}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role={role}
            aria-modal="true"
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            tabIndex={-1}
            className={`panel panel--${variant} panel--${size} ${className}`.trim()}
            variants={panelVariants[variant]}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={
              variant === "drawer"
                ? { type: "spring", stiffness: 320, damping: 34 }
                : { type: "spring", stiffness: 380, damping: 30 }
            }
          >
            {hideCloseButton ? null : (
              <button type="button" className="icon-button panel-close" onClick={onClose} aria-label="Close">
                <CloseIcon />
              </button>
            )}
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
