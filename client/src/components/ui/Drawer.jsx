"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export function Drawer({ open, onClose, title, children, side = "right" }) {
  // The drawer stays mounted even when closed (so the slide-out CSS
  // transition can play), but that means it always calls createPortal —
  // which would run during the very first client render used to match
  // against the server HTML, where `document` doesn't exist and this
  // returns null instead. `mounted` only flips true in an effect (which
  // never runs on the server), so that first client render still
  // returns null exactly like the server did, and the portal only
  // appears after hydration has already succeeded.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-90 bg-ink/50 transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`absolute inset-y-0 ${side}-0 flex w-full max-w-sm flex-col bg-white shadow-elevated transition-transform duration-200 ${open ? "translate-x-0" : side === "right" ? "translate-x-full" : "-translate-x-full"}`}
      >
        {title && (
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
            <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
            <button onClick={onClose} aria-label="Close" className="text-ink/40 hover:text-ink">
              <X size={20} />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
