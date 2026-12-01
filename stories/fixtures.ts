// Mock data for the stories. Invented, not real tenants or buildings.
import type { Ticket } from "@/lib/domain";

const HOUR = 36e5;
export const hoursFromNow = (h: number) => new Date(Date.now() + h * HOUR).toISOString();

export function makeTicket(overrides: Partial<Ticket> = {}): Ticket {
  return {
    id: "00000000-0000-0000-0000-000000000001",
    building_id: "b-alex-1",
    unit_id: "u-4b",
    parent_ticket_id: null,
    issue_type: "water",
    room: "Kitchen",
    scope: "apartment",
    urgency: "high",
    next_step: "schedule_technician",
    trade: "plumber",
    quick_fix_text: null,
    summary: "Dripping pipe under the kitchen sink, water on the floor.",
    safety_advice: null,
    classified_by: "rules",
    classification_confidence: null,
    status: "booked",
    needs_triage: false,
    needs_windows: false,
    landlord_touched: false,
    occurred_at: hoursFromNow(-3),
    due_at: hoursFromNow(20),
    resolved_at: null,
    archived_at: null,
    created_at: hoursFromNow(-3),
    ...overrides,
  };
}
