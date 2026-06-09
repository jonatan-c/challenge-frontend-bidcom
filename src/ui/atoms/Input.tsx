import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/ui/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...rest }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-[var(--radius-input)] border border-[var(--color-border)] bg-surface px-4 py-2 text-sm text-foreground placeholder:text-[var(--color-foreground-muted)] focus:outline-none focus:ring-2 focus:ring-accent",
        className,
      )}
      {...rest}
    />
  ),
);

Input.displayName = "Input";
