import Link from "next/link";
import { cn } from "@/ui/lib/cn";

type LogoProps = {
  className?: string;
};

export const Logo = ({ className }: LogoProps) => (
  <Link
    href="/"
    aria-label="Ir a la página principal de Bidcom"
    className={cn(
      "text-2xl font-bold tracking-tight text-foreground hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-accent rounded",
      className,
    )}
  >
    Bidcom
  </Link>
);
