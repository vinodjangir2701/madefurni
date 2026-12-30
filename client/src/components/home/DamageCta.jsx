import Link from "next/link";
import { ArrowRight, Camera, MessageCircle, Mic } from "lucide-react";

const STEPS = [
  [Camera, "Photo lijiye", "Damage wale hisse ki saaf photo upload karein."],
  [Mic, "Bolkar batayein", "Type karne ki zarurat nahi, Hindi me boliye."],
  [MessageCircle, "WhatsApp par quote", "Photo dekh kar hum aapse sampark karte hain."],
];

const BARS = [14, 26, 40, 22, 48, 30, 56, 34, 44, 20, 36, 16];

export function DamageCta() {
  return (
    <section className=" bg-ink text-white mt-12 sm:mt-24">
      <div className="reveal mx-auto grid max-w-content items-center gap-10 px-4 py-16 lg:grid-cols-[1.2fr_1fr] lg:px-6">
        <div>
          <h2 className="mt-3 text-section font-semibold">फर्नीचर टूट गया? बस दिखाइये और बोलिए.</h2>
          <ol className="mt-8 space-y-5">
            {STEPS.map(([Icon, title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-gold">
                  <Icon size={22} />
                </span>
                <span>
                  <span className="block font-semibold">
                    {i + 1}. {title}
                  </span>
                  <span className="block text-sm text-white/70">{text}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link
            href="/upload-damage-photo"
            className="mt-9 inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3 font-semibold text-ink hover:bg-gold-light"
          >
            Photo upload karein <ArrowRight size={16} />
          </Link>
        </div>

        {/* Sirf sajawat: voice typing ka preview */}
        <div aria-hidden className="rounded-lg border border-white/10 bg-white/5 p-8">
          <div className="flex h-20 items-center justify-center gap-1.5">
            {BARS.map((height, i) => (
              <span
                key={i}
                className="w-0.5 rounded-pill bg-gold motion-safe:animate-[voice-bar_1.1s_ease-in-out_infinite]"
                style={{ height, animationDelay: `${i * 0.09}s` }}
              />
            ))}
          </div>
          <p className="mt-6 rounded-md bg-white p-4 text-ink">
            “अलमारी का दरवाज़ा ढीला हो गया है और ठीक से बंद नहीं होता।”
          </p>
          <p className="mt-3 text-center text-xs text-white/50">कुछ इस तरह से बोलकर भेजे</p>
        </div>
      </div>
    </section>
  );
}
