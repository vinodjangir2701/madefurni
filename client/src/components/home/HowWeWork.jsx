import { Armchair, FileUp, CalendarCheck, Wrench } from "lucide-react";

const STEPS = [
  ["Choose Service", Armchair],
  ["Share Details", FileUp],
  ["Get Confirmed", CalendarCheck],
  ["On-Site Service", Wrench],
];

export function HowWeWork() {
  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="mb-8 text-center text-section font-semibold">How We Work ?</h2>
      <ol className="grid grid-cols-2 gap-y-6 rounded-t-lg bg-estimator-gradient py-8 sm:grid-cols-4 pb-20 sm:pb-8">
        {STEPS.map(([label, Icon], i) => (
          <li key={label} className="relative flex flex-col items-center gap-3 text-center font-semibold">
            {i < STEPS.length - 1 && (
              <span aria-hidden className="absolute left-1/2 top-8 hidden w-full border-t-2 border-dotted border-brand-red sm:block" />
            )}
            <span className="relative flex size-16 items-center justify-center rounded-full border-4 border-white bg-brand-red text-white">
              <Icon size={26} />
            </span>
            {label}
          </li>
        ))}
      </ol>
    </div>
  );
}
