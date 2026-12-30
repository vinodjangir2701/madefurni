import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";

export const Select = forwardRef(
  ({ label, error, hint, required, options, placeholder, className = "", id, ...props }, ref) => {
    const selectId = id ?? props.name;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={selectId} className="text-sm font-medium text-ink">
            {label}
            {required && <span className="ml-0.5 text-brand-red">*</span>}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            required={required}
            aria-invalid={Boolean(error)}
            defaultValue={props.defaultValue ?? (placeholder ? "" : undefined)}
            className={`w-full appearance-none rounded-md border bg-white px-3 py-2.5 pr-9 text-sm transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-red/20 ${error ? "border-error focus:border-error" : "border-ink/15 focus:border-brand-red"} ${className}`}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink/40"
          />
        </div>
        {error ? (
          <p className="text-xs text-error">{error}</p>
        ) : hint ? (
          <p className="text-xs text-ink/40">{hint}</p>
        ) : null}
      </div>
    );
  },
);

Select.displayName = "Select";
