import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductGridSkeleton } from "./ProductGridSkeleton";

const meta = {
  title: "Organisms/ProductGridSkeleton",
  component: ProductGridSkeleton,
  parameters: { layout: "fullscreen" },
  argTypes: {
    count: { control: { type: "number", min: 1, max: 24 } },
  },
} satisfies Meta<typeof ProductGridSkeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { count: 8 } };
export const Few: Story = { args: { count: 3 } };
export const Many: Story = { args: { count: 12 } };
