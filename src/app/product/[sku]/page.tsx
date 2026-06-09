import { Suspense } from "react";
import {
  getProductBySkuUseCase,
  getTopCategoriesUseCase,
} from "@/infrastructure/composition-root";
import { ProductImage } from "@/ui/atoms/ProductImage";
import { Price } from "@/ui/atoms/Price";
import { EmptyState } from "@/ui/organisms/EmptyState";

type ProductPageProps = {
  params: Promise<{ sku: string }>;
};

async function ProductDetail({ skuPromise }: { skuPromise: Promise<string> }) {
  "use cache";
  const sku = await skuPromise;
  const product = await getProductBySkuUseCase.execute(sku);
  

  if (!product) {
    const categories = await getTopCategoriesUseCase.execute();
    return <EmptyState categories={categories} />;
  }

  return (
    <article className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <ProductImage src={product.thumbnail} alt={product.title} priority />
      <div className="flex flex-col gap-4">
        <p className="text-sm uppercase tracking-wide text-(--color-foreground-muted)">
          {product.category}
        </p>
        <h1 className="text-2xl font-semibold text-foreground">
          {product.title}
        </h1>
        <Price value={product.price} className="text-2xl" />
        <p className="text-xs text-(--color-foreground-muted)">
          SKU: {product.sku}
        </p>
      </div>
    </article>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  const skuPromise = params.then(({ sku }) => sku);
  return (
    <Suspense fallback={<p>Cargando producto...</p>}>
      <ProductDetail skuPromise={skuPromise} />
    </Suspense>
  );
}
