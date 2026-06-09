import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CategoryLink } from "./CategoryLink";

const meta = {
  title: "Molecules/CategoryLink",
  component: CategoryLink,
  parameters: { layout: "padded" },
} satisfies Meta<typeof CategoryLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { category: { slug: "beauty", name: "Beauty" } },
};

export const LongName: Story = {
  args: {
    category: { slug: "home-decoration", name: "Home Decoration & Lighting" },
  },
};
