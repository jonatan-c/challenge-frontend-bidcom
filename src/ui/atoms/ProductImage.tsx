import Image from "next/image";
import { cn } from "@/ui/lib/cn";

type ProductImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

export const ProductImage = ({
  src,
  alt,
  priority,
  className,
}: ProductImageProps) => (
  <div
    className={cn(
      "relative aspect-square w-full overflow-hidden bg-[var(--color-surface-muted)]",
      className,
    )}
  >
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
      className="object-contain"
      priority={priority}
    />
  </div>
);
