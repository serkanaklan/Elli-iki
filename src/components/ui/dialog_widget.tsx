
"use client";

import "./dialog_widget.css";

interface ConfirmDialogProps {
  title: string;
  description: string;
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  type?: "success" | "danger" | "warning" | "info";
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
  amount?: string;
}

export default function ConfirmDialog({
  title,
  description,
  open,
  onConfirm,
  onCancel,
  type = "info",
  confirmText = "Yeni Oyun",
  cancelText = "Kapat",
  showCancel = false,
  amount,
}: ConfirmDialogProps) {
  if (!open) return null;

  const icons = {
    success: "🏆",
    danger: "✕",
    warning: "⚠",
    info: "♠",
  };

  return (
    <div className="dialog-overlay">
      <div
        className={`dialog-content dialog-${type}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <div className="dialog-icon">{icons[type]}</div>

        <h2 id="dialog-title">{title}</h2>
        <p>{description}</p>

        {amount && (
          <div className="dialog-amount">{amount}</div>
        )}

        <div className="dialog-actions">
          {showCancel && (
            <button
              className="dialog-cancel"
              onClick={onCancel}
            >
              {cancelText}
            </button>
          )}

          <button
            className="dialog-confirm"
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
