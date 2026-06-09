type ProductGridSkeletonProps = {
  count?: number;
};

export const ProductGridSkeleton = ({
  count = 8,
}: ProductGridSkeletonProps) => (
  <ul
    aria-hidden
    className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
  >
    {Array.from({ length: count }).map((_, i) => (
      <li
        key={i}
        className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface p-4"
      >
        <div className="aspect-square w-full animate-pulse rounded bg-[var(--color-surface-muted)]" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-[var(--color-surface-muted)]" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-[var(--color-surface-muted)]" />
      </li>
    ))}
  </ul>
);
