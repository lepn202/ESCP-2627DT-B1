import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Camera } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui";

const meta: Meta<typeof Button> = {
  title: "Core/Button",
  component: Button,
  args: { children: "Book technician", variant: "primary" },
  argTypes: { variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "destructive"] } },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: "secondary", children: "Didn't work" } };
export const Ghost: Story = { args: { variant: "ghost", children: "Cancel" } };
export const Destructive: Story = { args: { variant: "destructive", children: "Book now" } };
export const Disabled: Story = { args: { disabled: true } };
export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Camera className="size-5" aria-hidden /> Take photo
      </>
    ),
  },
};
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <ButtonLink href="#" variant="secondary">
        Link button
      </ButtonLink>
    </div>
  ),
};
