import { forwardRef } from "react";
import Link from "next/link";

const variantClasses = {
  // solid black — e.g. "Book Carpenter →" in the header
  primary: "bg-ink text-white hover:bg-ink/90",
  // solid red — main lead-gen CTAs, e.g. "Book On-Site Furniture Survey"
  accent: "bg-brand-red text-white hover:bg-brand-red-dark",
  // outlined red — e.g. "Upload Damage Photo" in the header
  outline: "border border-brand-red text-brand-red hover:bg-brand-red/5",
};

const sizeClasses = {
  sm: "text-sm px-4 py-2",
  md: "text-sm px-5 py-3",
  lg: "text-base px-6 py-3.5",
};

export const Button = forwardRef(
  ({ variant = "primary", size = "md", href, className = "", children, ...props }, ref) => {
    const classes = `inline-flex items-center justify-center gap-2 rounded-pill font-medium transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
