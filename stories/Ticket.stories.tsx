import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DueTag, IssueIcon, ProgressTracker, StageChip, UrgencyBadge } from "@/components/ticket-ui";
import { ISSUE_LABEL, ISSUE_TYPES, STATUSES, URGENCIES } from "@/lib/domain";
import { hoursFromNow } from "./fixtures";

const meta: Meta = { title: "Ticket/Status components" };
export default meta;

export const Urgency: StoryObj<typeof UrgencyBadge> = {
  name: "Urgency badge",
  render: () => (
    <div className="flex flex-wrap gap-2">
      {URGENCIES.map((u) => (
        <UrgencyBadge key={u} urgency={u} />
      ))}
      <UrgencyBadge urgency={null} />
    </div>
  ),
};

export const Stage: StoryObj = {
  name: "Stage chip",
  render: () => (
    <div className="flex flex-col gap-2">
      {STATUSES.map((s) => (
        <div key={s} className="grid grid-cols-[120px_1fr] items-center">
          <span className="font-mono text-[13px] text-muted-foreground">{s}</span>
          <StageChip status={s} />
        </div>
      ))}
    </div>
  ),
};

export const Due: StoryObj = {
  name: "Due-time tag",
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <DueTag ticket={{ status: "booked", due_at: hoursFromNow(-3) }} />
      <DueTag ticket={{ status: "booked", due_at: hoursFromNow(4) }} />
      <DueTag ticket={{ status: "booked", due_at: hoursFromNow(72) }} />
      <DueTag ticket={{ status: "resolved", due_at: hoursFromNow(-3) }} />
    </div>
  ),
};

export const Tracker: StoryObj<typeof ProgressTracker> = {
  name: "Progress tracker",
  render: () => (
    <div className="flex max-w-sm flex-col gap-6">
      {(["logged", "booked", "in_progress", "resolved"] as const).map((s) => (
        <ProgressTracker key={s} status={s} />
      ))}
      <ProgressTracker status="booked" compact />
    </div>
  ),
};

export const Issues: StoryObj = {
  name: "Issue icons",
  render: () => (
    <div className="flex flex-wrap gap-6">
      {ISSUE_TYPES.map((t) => (
        <span key={t} className="flex items-center gap-2 text-sm">
          <IssueIcon type={t} /> {ISSUE_LABEL[t]}
        </span>
      ))}
    </div>
  ),
};
