import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BottomNav } from "@/app/app/bottom-nav";

const meta: Meta<typeof BottomNav> = {
  title: "Tenant app/Bottom navigation",
  component: BottomNav,
  parameters: { layout: "fullscreen", viewport: { defaultViewport: "mobile1" } },
  decorators: [(Story) => <div className="relative h-[200px]">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof BottomNav>;

export const Home: Story = { parameters: { nextjs: { navigation: { pathname: "/app" } } } };
export const Messages: Story = { parameters: { nextjs: { navigation: { pathname: "/app/messages" } } } };
