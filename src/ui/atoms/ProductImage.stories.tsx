import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductImage } from "./ProductImage";

const meta = {
  title: "Atoms/ProductImage",
  component: ProductImage,
  parameters: { layout: "padded" },
  argTypes: {
    src: { control: "text" },
    alt: { control: "text" },
    priority: { control: "boolean" },
  },
} satisfies Meta<typeof ProductImage>;

export default meta;

type Story = StoryObj<typeof meta>;

const SAMPLE_SRC =
  "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png";

export const Default: Story = {
  args: { src: SAMPLE_SRC, alt: "Essence Mascara Lash Princess" },
};

export const Priority: Story = {
  args: { src: SAMPLE_SRC, alt: "Above the fold", priority: true },
};
