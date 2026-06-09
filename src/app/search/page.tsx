import { Suspense } from "react";
import { SearchResults } from "../_components/SearchResults";
import { ProductGridSkeleton } from "@/ui/organisms/ProductGridSkeleton";

type SearchParams = Promise<{ s?: string | string[] }>;

const normalizeTerm = (raw?: string | string[]) => {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (value ?? "").trim();
};

async function SearchHeading({ termPromise }: { termPromise: Promise<string> }) {
  const term = await termPromise;
  if (!term) return null;
  return (
    <h1 className="text-xl font-semibold">Resultados para “{term}”</h1>
  );
}

async function SearchResultsBoundary({
  termPromise,
}: {
  termPromise: Promise<string>;
}) {
  const term = await termPromise;
  return <SearchResults query={term} />;
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const termPromise = searchParams.then(({ s }) => normalizeTerm(s));

  return (
    <div className="flex flex-col gap-6">
      <Suspense fallback={null}>
        <SearchHeading termPromise={termPromise} />
      </Suspense>
      <Suspense fallback={<ProductGridSkeleton />}>
        <SearchResultsBoundary termPromise={termPromise} />
      </Suspense>
    </div>
  );
}
