import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "Organisms/EmptyState",
  component: EmptyState,
  parameters: { layout: "padded" },
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FiveCategories: Story = {
  args: {
    categories: [
      { slug: "beauty", name: "Beauty" },
      { slug: "fragrances", name: "Fragrances" },
      { slug: "furniture", name: "Furniture" },
      { slug: "groceries", name: "Groceries" },
      { slug: "home-decoration", name: "Home Decoration" },
    ],
  },
};
