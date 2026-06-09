import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductGrid } from "./ProductGrid";
import type { Product } from "@/domain/product/product.entity";

const sample: Product[] = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  sku: `SKU-${i + 1}`,
  title: `Producto ${i + 1}`,
  price: (i + 1) * 19.99,
  thumbnail:
    "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png",
  category: "beauty",
}));

const meta = {
  title: "Organisms/ProductGrid",
  component: ProductGrid,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ProductGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { products: sample },
};

export const Empty: Story = {
  args: { products: [] },
};
