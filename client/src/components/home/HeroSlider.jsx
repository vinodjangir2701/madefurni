"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from "lucide-react";

const SLIDES = [
  ["Woodworking & Furniture Services", "From 90-minutes doorstep repair services", "/images/hero.jpg"],
  ["Modular Kitchens, Built Around You", "Design, materials and installation handled end to end", "/images/hero2.png"],
  ["Restore, Don't Replace", "Furniture restoration that looks and feels brand new", "/images/hero3.png"],
];

const arrow =
  "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-card transition-colors hover:bg-brand-red hover:text-white sm:flex";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const [title, subtitle] = SLIDES[index];
  const go = (step) => setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);

  // Apne aap badalta hai; hover/focus par ruk jaata hai
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => go(1), 6000);
    return () => clearTimeout(timer);
  }, [index, paused]);

  return (
    <section aria-roledescription="carousel" aria-label="Highlights">
      <div
        className="relative flex h-[460px] items-center overflow-hidden bg-surface-cream lg:h-[560px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const distance = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(distance) > 50) go(distance < 0 ? 1 : -1);
        }}
      >
        {/* Mobile par photo text ke neeche, desktop par poori background me */}
        <div className="absolute inset-x-0 top-44 bottom-0 sm:top-0">
          {SLIDES.map(([, , src], i) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes=""
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className={`object-cover object-[50%_top] sm:object-[72%_center] transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          {/* Text padhne ke liye halka parda */}
          {/* <div className="absolute inset-0 bg-linear-to-b from-surface-cream to-transparent to-30% sm:bg-linear-to-r sm:from-surface-cream sm:via-surface-cream/65 sm:via-35% sm:to-60%" /> */}
          <div className="absolute inset-0 bg-ink/40" />
        </div>

        <div className="relative mx-auto w-full max-w-content self-start px-4 pt-10 sm:self-center sm:px-16 sm:pt-0 lg:px-6 ">
          <div className="flex flex-col items-center gap-4 text-center sm:items-center sm:text-center">
            <div key={index} className="max-w-lg motion-safe:animate-[hero-in_0.6s_ease-out]">
              <h1 className="font-bold text-white text-5xl!">{title}</h1>   {/* text-hero */}
              <p className="mt-4 text-lg text-white/80">{subtitle}</p>
            </div>
            <div className="mt-6 hidden flex-wrap gap-3 sm:flex ">
              <Link href="/estimate" className="btn btn-primary">
                Get an estimate <ArrowRight size={16} />
              </Link>
              <Link href="/upload-damage-photo" className="btn btn-outline">
                Send a photo
              </Link>
            </div>
          </div>
        </div>

        <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className={`${arrow} left-3`}>
          <ChevronLeft size={20} />
        </button>
        <button type="button" aria-label="Next slide" onClick={() => go(1)} className={`${arrow} right-3`}>
          <ChevronRight size={20} />
        </button>

        <div className="absolute inset-x-0 bottom-14 flex justify-center gap-2">
          {SLIDES.map(([slideTitle], i) => (
            <button
              key={slideTitle}
              type="button"
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-pill shadow-card transition-all ${i === index ? "w-7 bg-brand-red" : "w-2 bg-white"}`}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto -mt-10 w-[min(92%,32rem)] rounded-lg bg-estimator-gradient p-4 shadow-elevated">
        <p className="mb-3 text-sub text-ink">
          From <strong>90-minutes</strong> doorstep repair services
        </p>
        <div className="btn-glow flex items-center justify-between rounded-xl bg-white px-4 py-3">
          <span className="flex items-center gap-2 font-semibold">
            <MapPin size={18} /> Jaipur
          </span>
          <Link href="/book-carpenter" className="flex items-center gap-2 font-medium hover:text-brand-red">
            Book Carpenter <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
