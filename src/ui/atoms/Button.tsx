import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/ui/lib/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

const variants = {
  primary:
    "bg-brand text-brand-foreground hover:opacity-90 focus:ring-2 focus:ring-accent",
  ghost:
    "bg-transparent text-foreground hover:bg-[var(--color-surface-muted)] focus:ring-2 focus:ring-accent",
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", type = "button", ...rest }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-[var(--radius-input)] px-4 py-2 text-sm font-medium transition focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className,
      )}
      {...rest}
    />
  ),
);

Button.displayName = "Button";
