import { forwardRef } from "react";

export const Textarea = forwardRef(
  ({ label, error, hint, required, className = "", id, rows = 4, ...props }, ref) => {
    const textareaId = id ?? props.name;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={textareaId} className="text-sm font-medium text-ink">
            {label}
            {required && <span className="ml-0.5 text-brand-red">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined}
          className={`rounded-md border px-3 py-2.5 text-sm transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-red/20 ${
            error ? "border-error focus:border-error" : "border-ink/15 focus:border-brand-red"
          } ${className}`}
          {...props}
        />
        {error ? (
          <p id={`${textareaId}-error`} className="text-xs text-error">
            {error}
          </p>
        ) : hint ? (
          <p id={`${textareaId}-hint`} className="text-xs text-ink/40">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
