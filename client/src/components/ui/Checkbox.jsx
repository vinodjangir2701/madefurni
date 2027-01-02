import { forwardRef } from "react";
import { Check } from "lucide-react";

export const Checkbox = forwardRef(({ label, id, className = "", ...props }, ref) => {
  const checkboxId = id ?? props.name;

  return (
    <label
      htmlFor={checkboxId}
      className="flex cursor-pointer items-center gap-2 text-sm text-ink/80"
    >
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          className={`peer h-5 w-5 shrink-0 appearance-none rounded-sm border border-ink/25 checked:border-brand-red checked:bg-brand-red ${className}`}
          {...props}
        />
        <Check
          size={14}
          strokeWidth={3}
          className="pointer-events-none absolute text-white opacity-0 peer-checked:opacity-100"
        />
      </span>
      {label}
    </label>
  );
});

Checkbox.displayName = "Checkbox";
