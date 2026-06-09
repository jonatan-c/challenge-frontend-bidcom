import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Price } from "./Price";

const meta = {
  title: "Atoms/Price",
  component: Price,
  argTypes: {
    value: { control: "number" },
    currency: { control: "select", options: ["USD", "EUR", "ARS"] },
    locale: { control: "select", options: ["en-US", "es-ES", "es-AR"] },
  },
} satisfies Meta<typeof Price>;

export default meta;

type Story = StoryObj<typeof meta>;

export const USD: Story = { args: { value: 1234.56 } };
export const EUR: Story = { args: { value: 99, currency: "EUR", locale: "es-ES" } };
export const ARS: Story = {
  args: { value: 999999, currency: "ARS", locale: "es-AR" },
};
