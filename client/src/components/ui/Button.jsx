import { forwardRef } from "react";

const variants = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-500",
  secondary:
    "bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700",
  ghost:
    "bg-transparent text-muted hover:bg-slate-200/70 hover:text-ink dark:hover:bg-slate-800",
};

const Button = forwardRef(
  ({ className = "", variant = "primary", asChild = false, ...props }, ref) => {
    if (asChild && props.children) {
      return (
        <span
          ref={ref}
          className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition ${variants[variant]} ${className}`}
        >
          {props.children}
        </span>
      );
    }

    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition ${variants[variant]} ${className}`}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export default Button;
