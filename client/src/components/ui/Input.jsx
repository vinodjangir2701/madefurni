import { forwardRef } from "react";
import {
  UserRoundIcon,
  PhoneIcon,
  MailIcon,
  MapPinIcon,
} from "@animateicons/react/lucide";

export const Input = forwardRef(
  ({ label, error, hint, required, className = "", id, ...props }, ref) => {
    const inputId = id ?? props.name;

    const icons = {
      name: UserRoundIcon,
      phone: PhoneIcon,
      email: MailIcon,
      location: MapPinIcon,
    };

    const Icon = icons[props.name];

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-ink">
            {label}
            {required && <span className="ml-0.5 text-brand-red">*</span>}
          </label>
        )}

        <div className="relative">
          {Icon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink pt-1.5">
              <Icon size={19} />
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={
              error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
            }
            className={`w-full rounded-md border py-2.5 text-sm transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-red/20 ${
              Icon ? "pl-10 pr-3" : "px-3"
            } ${
              error
                ? "border-error focus:border-error"
                : "border-ink/15 focus:border-brand-red"
            } ${className}`}
            {...props}
          />
        </div>

        {error ? (
          <p id={`${inputId}-error`} className="text-xs text-error">
            {error}
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="text-xs text-ink/40">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";