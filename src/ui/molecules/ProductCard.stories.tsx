import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductCard } from "./ProductCard";

const meta = {
  title: "Molecules/ProductCard",
  component: ProductCard,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ProductCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    product: {
      id: 1,
      sku: "MASC-001",
      title: "Essence Mascara Lash Princess",
      price: 9.99,
      thumbnail:
        "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png",
      category: "beauty",
    },
  },
};

export const LongTitle: Story = {
  args: {
    product: {
      id: 2,
      sku: "PHN-998",
      title:
        "iPhone Pro Max 1TB con un título extremadamente largo que rompe en dos líneas para probar el line-clamp",
      price: 1499.99,
      thumbnail:
        "https://cdn.dummyjson.com/products/images/smartphones/iPhone%20X/thumbnail.png",
      category: "smartphones",
    },
  },
};
