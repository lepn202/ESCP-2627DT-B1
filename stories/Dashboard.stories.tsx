import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { KpiTile, PageHeader } from "@/components/dashboard-ui";
import { Button } from "@/components/ui";

const meta: Meta = { title: "Dashboard/KPI & header" };
export default meta;

export const KpiBar: StoryObj = {
  name: "KPI bar",
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiTile main label="Issue to fix" value="2.4 d" note="Median, last 30 days" />
      <KpiTile label="Open" value={12} note="3 booked" />
      <KpiTile label="Resolved" value={48} note="Last 30 days" />
      <KpiTile tone="alert" label="Overdue" value={2} note="Past their due time" />
    </div>
  ),
};

export const Header: StoryObj = {
  render: () => (
    <PageHeader
      crumbs="Portfolio / Alexanderplatz 1"
      title="Alexanderplatz 1"
      subtitle="10178 Berlin · 12 units"
      actions={<Button variant="secondary">Invite tenants</Button>}
    />
  ),
};
