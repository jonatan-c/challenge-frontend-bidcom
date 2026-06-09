import { Suspense } from "react";
import { SearchResults } from "./_components/SearchResults";
import { ProductGridSkeleton } from "@/ui/organisms/ProductGridSkeleton";

export default function HomePage() {
  return (
    <Suspense fallback={<ProductGridSkeleton />}>
      <SearchResults query="" />
    </Suspense>
  );
}
