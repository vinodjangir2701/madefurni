"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from "lucide-react";

const SLIDES = [
  ["Woodworking & Furniture Services", "From 90-minutes doorstep repair services"],
  ["Modular Kitchens, Built Around You", "Design, materials and installation handled end to end"],
  ["Restore, Don't Replace", "Furniture restoration that looks and feels brand new"],
];

const arrow =
  "absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-card";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [title, subtitle] = SLIDES[index];
  const go = (step) => setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);

  return (
    <section>
      {/* Photo: public/images/hero.jpg */}

      <div className="relative flex h-[340px] items-center bg-surface-cream bg-[url(/images/hero.jpg)] bg-cover bg-center lg:h-[420px]">

        <div className="mx-auto flex w-full max-w-content flex-col items-center px-4 pt-10 pb-20 text-center">
          <h1 className="max-w-md text-hero font-bold text-ink">
            {title}
          </h1>

          <p className="mt-4 text-lg text-ink/70">
            {subtitle}
          </p>

          <div className="mt-6 hidden sm:flex flex-wrap justify-center gap-3">
            <Link
              href="/estimate"
              className="inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-red-dark"
            >
              Get an estimate <ArrowRight size={16} />
            </Link>

            <Link
              href="/upload-damage-photo"
              className="inline-flex items-center gap-2 rounded-md border border-ink/20 bg-white px-5 py-2.5 text-sm font-semibold hover:border-ink"
            >
              Send a photo
            </Link>
          </div>
        </div>

        <div className="hidden sm:flex">
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className={`${arrow} left-3`}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => go(1)} className={`${arrow} right-3`}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="relative mx-auto -mt-12 w-[min(92%,32rem)] rounded-lg bg-estimator-gradient p-4 shadow-elevated">
        <p className="mb-3 text-ink/80">
          From <strong>90-minutes</strong> doorstep repair services
        </p>
        <div className="flex items-center justify-between rounded-md bg-white px-4 py-3">
          <span className="flex items-center gap-2 font-semibold">
            <MapPin size={18} /> Jaipur
          </span>
          <Link href="/book-carpenter" className="flex items-center gap-2 font-medium">
            Book Carpenter <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
