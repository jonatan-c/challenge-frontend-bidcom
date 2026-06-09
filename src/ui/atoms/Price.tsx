import { cn } from "@/ui/lib/cn";

type PriceProps = {
  value: number;
  currency?: string;
  locale?: string;
  className?: string;
};

const formatter = (currency: string, locale: string) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  });

export const Price = ({
  value,
  currency = "USD",
  locale = "en-US",
  className,
}: PriceProps) => (
  <span
    className={cn("font-semibold text-foreground tabular-nums", className)}
    aria-label={`Precio: ${value} ${currency}`}
  >
    {formatter(currency, locale).format(value)}
  </span>
);
