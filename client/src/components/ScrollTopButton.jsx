"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Thoda scroll karne par dikhta hai; click karne se page upar chala jaata hai. */
export function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Page ke upar jayein"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      // mobile par neeche wale action bar ke upar rahe
      className={`fixed right-4 bottom-20 z-40 flex size-12 items-center justify-center rounded-full bg-brand-red text-white shadow-[0_0_18px_4px_rgb(229_38_38/0.55)] transition-all duration-300 hover:bg-brand-red-dark lg:right-6 lg:bottom-6 ${
        visible ? "opacity-100" : "invisible translate-y-4 opacity-0"
      }`}
    >
      <span aria-hidden className="absolute inset-0 rounded-full bg-brand-red opacity-40 motion-safe:animate-ping" />
      <ArrowUp size={22} className="relative" />
    </button>
  );
}
