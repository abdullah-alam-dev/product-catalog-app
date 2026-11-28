"use client";

import Modal from "@/components/ui/Modal";
import { TrashIcon } from "@/components/ui/Icons";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      labelledBy="confirm-title"
      describedBy="confirm-message"
      role="alertdialog"
      size="sm"
      hideCloseButton
    >
      <div className="confirm">
        <span className="confirm-icon" aria-hidden="true">
          <TrashIcon size={22} />
        </span>
        <h2 id="confirm-title" className="confirm-title">
          {title}
        </h2>
        <p id="confirm-message" className="confirm-message">
          {message}
        </p>
        <div className="confirm-actions">
          {/* Focus starts on the safe choice. */}
          <button type="button" className="button button--ghost" onClick={onCancel} data-autofocus>
            Cancel
          </button>
          <button type="button" className="button button--danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
