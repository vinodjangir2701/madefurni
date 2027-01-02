"use client";

import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const arrow =
  "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white text-ink shadow-elevated transition-colors hover:bg-brand-red hover:text-white sm:flex";

/**
 * Left/right slider: mobile par thumb se swipe, desktop par mouse se pakad kar kheenchein,
 * arrow buttons ya keyboard ke ← → se chalayein.
 */
export function Carousel({ label, children, itemClassName = "", trackClassName = "gap-4" }) {
  const trackRef = useRef(null);
  const dragged = useRef(false);
  const [edges, setEdges] = useState({ start: true, end: true });

  function updateEdges() {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }

  useEffect(() => {
    const observer = new ResizeObserver(updateEdges);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [children]);

  function slide(direction) {
    const el = trackRef.current;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  function handleKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    slide(event.key === "ArrowLeft" ? -1 : 1);
  }

  // Sirf mouse ke liye; touch par browser ka apna swipe chalta hai
  function handlePointerDown(event) {
    dragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = trackRef.current;
    const startX = event.clientX;
    const startLeft = el.scrollLeft;

    function move(e) {
      const distance = e.clientX - startX;
      if (!dragged.current && Math.abs(distance) < 6) return;
      dragged.current = true;
      el.style.scrollSnapType = "none";
      el.scrollLeft = startLeft - distance;
    }
    function up() {
      el.style.scrollSnapType = "";
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="relative">
      <ul
        ref={trackRef}
        tabIndex={0}
        onScroll={updateEdges}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // kheenchne ke baad link galti se na khule
          if (!dragged.current) return;
          e.preventDefault();
          e.stopPropagation();
          dragged.current = false;
        }}
        className={`no-scrollbar flex snap-x snap-mandatory overflow-x-auto py-2 select-none ${
          edges.start && edges.end ? "" : "cursor-grab active:cursor-grabbing"
        } ${trackClassName}`}
      >
        {Children.map(children, (child) => (
          <li className={`shrink-0 snap-start ${itemClassName}`}>{child}</li>
        ))}
      </ul>

      {!edges.start && (
        <button type="button" aria-label="Scroll left" onClick={() => slide(-1)} className={`${arrow} -left-16`}>
          <ChevronLeft size={20} />
        </button>
      )}
      {!edges.end && (
        <button type="button" aria-label="Scroll right" onClick={() => slide(1)} className={`${arrow} -right-16`}>
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
}
