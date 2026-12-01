import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FixaLockup, FixaMark, FixaWordmark } from "@/components/logo";

const meta: Meta = { title: "Brand/Logo" };
export default meta;

export const Wordmark: StoryObj = { render: () => <FixaWordmark className="h-10 w-auto" /> };
export const Mark: StoryObj = {
  render: () => (
    <div className="flex items-center gap-6">
      <FixaMark className="size-16" />
      <FixaMark className="size-16" round />
      <FixaMark className="size-6" />
    </div>
  ),
};
export const Lockup: StoryObj = { render: () => <FixaLockup /> };
