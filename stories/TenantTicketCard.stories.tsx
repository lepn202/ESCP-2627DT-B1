import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TenantTicketCard } from "@/components/tenant-ticket-card";
import { makeTicket } from "./fixtures";

const meta: Meta<typeof TenantTicketCard> = {
  title: "Ticket/Tenant ticket card",
  component: TenantTicketCard,
  decorators: [(Story) => <div className="max-w-md">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof TenantTicketCard>;

export const Booked: Story = { args: { ticket: makeTicket() } };
export const JustReceived: Story = { args: { ticket: makeTicket({ status: "logged", classified_by: null, issue_type: null, summary: null }) } };
export const InProgress: Story = {
  args: { ticket: makeTicket({ issue_type: "heating", status: "in_progress", summary: "Bedroom radiator cold, likely a faulty valve.", trade: "heating" }) },
};
export const Resolved: Story = {
  args: { ticket: makeTicket({ issue_type: "defect", status: "resolved", urgency: "low", summary: "Bathroom door hinge squeaks." }) },
};
