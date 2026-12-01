import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = { title: "Foundations/Tokens", parameters: { layout: "padded" } };
export default meta;

type Swatch = { token: string; value: string; note?: string };

const BASE: Swatch[] = [
  { token: "background", value: "#F6F6F2", note: "App ground" },
  { token: "card", value: "#FFFFFF", note: "Surfaces" },
  { token: "muted", value: "#EDEDE6", note: "Subtle fills" },
  { token: "border", value: "#DADAD2" },
  { token: "muted-foreground", value: "#4E5A55", note: "Secondary text, 6.8:1" },
  { token: "foreground", value: "#16201C", note: "Primary text, 16:1" },
  { token: "primary", value: "#0E5E4E", note: "Actions, resolved stage" },
  { token: "primary-soft", value: "#DCEFE9", note: "Broadcast banner" },
  { token: "signal", value: "#EA7A2E", note: "Logo dot only" },
];

const URGENCY = [
  { level: "Emergency", strong: "#B42318", tint: "#FDE8E6", text: "#9A1C12" },
  { level: "High", strong: "#C4570A", tint: "#FDEEDC", text: "#8F3E06" },
  { level: "Medium", strong: "#E3B341", tint: "#FBF1D3", text: "#6E5100" },
  { level: "Low", strong: "#B7BEC8", tint: "#EEF0F3", text: "#475467" },
];

const STAGES: Swatch[] = [
  { token: "stage-logged", value: "#4E5A55", note: "1 · Logged (outline dot)" },
  { token: "stage-booked", value: "#8FA8E8", note: "2 · Booked" },
  { token: "stage-progress", value: "#1F4FBF", note: "3 · In progress" },
  { token: "primary", value: "#0E5E4E", note: "4 · Resolved" },
];

function Chip({ s }: { s: Swatch }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="h-16 rounded-xl border border-border" style={{ background: s.value }} />
      <div className="flex flex-col">
        <span className="text-sm font-semibold">{s.token}</span>
        <span className="font-mono text-[13px] text-muted-foreground">{s.value}</span>
        {s.note && <span className="text-xs text-muted-foreground">{s.note}</span>}
      </div>
    </div>
  );
}

export const Colour: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h2 className="label-caps text-muted-foreground">Base</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">{BASE.map((s) => <Chip key={s.token} s={s} />)}</div>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="label-caps text-muted-foreground">Urgency: strong / tint / text on tint</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {URGENCY.map((u) => (
            <div key={u.level} className="flex flex-col gap-2">
              <div className="flex h-16 overflow-hidden rounded-xl border border-border">
                <div className="flex-1" style={{ background: u.strong }} />
                <div className="flex flex-1 items-center justify-center text-sm font-semibold" style={{ background: u.tint, color: u.text }}>
                  {u.level}
                </div>
              </div>
              <span className="font-mono text-[13px] text-muted-foreground">
                {u.strong} · {u.tint} · {u.text}
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="label-caps text-muted-foreground">Ticket stage</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{STAGES.map((s) => <Chip key={s.note} s={s} />)}</div>
      </section>
    </div>
  ),
};

const TYPE = [
  { name: "Display", cls: "text-[40px] leading-[44px] font-bold tracking-[-0.02em]", spec: "40 / 44 · 700" },
  { name: "Heading 1", cls: "text-[28px] leading-[34px] font-bold tracking-[-0.01em]", spec: "28 / 34 · 700" },
  { name: "Heading 2", cls: "text-[20px] leading-[28px] font-semibold", spec: "20 / 28 · 600" },
  { name: "Body", cls: "text-base", spec: "16 / 24 · 400" },
  { name: "Small", cls: "text-sm", spec: "14 / 20 · 400" },
  { name: "Label", cls: "label-caps", spec: "12 / 16 · 600 · uppercase" },
  { name: "Mono", cls: "font-mono text-[13px]", spec: "13 · 500 · IBM Plex Mono" },
];

export const Typography: StoryObj = {
  render: () => (
    <div className="flex flex-col divide-y divide-border">
      {TYPE.map((t) => (
        <div key={t.name} className="grid grid-cols-[140px_1fr] items-baseline gap-4 py-4">
          <span className="font-mono text-[13px] text-muted-foreground">{t.spec}</span>
          <span className={t.cls}>{t.name}: The pipe under my sink is dripping</span>
        </div>
      ))}
    </div>
  ),
};

export const RadiusAndElevation: StoryObj = {
  name: "Radius & elevation",
  render: () => (
    <div className="flex flex-wrap gap-6">
      {[
        { label: "Elevation 0 · 1 px border · radius 12", cls: "border border-border" },
        { label: "Elevation 1 · radius 12", cls: "shadow-1" },
        { label: "Elevation 2 · radius 12", cls: "shadow-2" },
      ].map((e) => (
        <div key={e.label} className={`flex h-28 w-56 items-end rounded-xl bg-card p-4 text-sm text-muted-foreground ${e.cls}`}>
          {e.label}
        </div>
      ))}
    </div>
  ),
};
