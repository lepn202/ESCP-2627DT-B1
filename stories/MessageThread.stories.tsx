import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MessageThread, type Message } from "@/components/message-thread";
import { hoursFromNow } from "./fixtures";

const MESSAGES: Message[] = [
  { id: "1", from: "tenant", author_name: "Mara", text: "The pipe under my kitchen sink is dripping.", created_at: hoursFromNow(-3) },
  { id: "2", from: "ai", author_name: null, text: "Received, we're on it. A plumber is booked for tomorrow, 10:00–12:00.", created_at: hoursFromNow(-2.9) },
  { id: "3", from: "technician", author_name: "Plumbing Kreuzberg", text: "Confirmed. See you tomorrow.", created_at: hoursFromNow(-2) },
  { id: "4", from: "landlord", author_name: "Markus", text: "Thanks for reporting it early, Mara.", created_at: hoursFromNow(-1) },
];

const meta: Meta<typeof MessageThread> = {
  title: "Messages/Ticket thread",
  component: MessageThread,
  args: { messages: MESSAGES, viewer: "tenant" },
  argTypes: { viewer: { control: "inline-radio", options: ["tenant", "landlord"] } },
  decorators: [(Story) => <div className="max-w-md">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof MessageThread>;

export const TenantView: Story = {};
export const LandlordView: Story = { args: { viewer: "landlord" } };
export const Empty: Story = { args: { messages: [] } };
