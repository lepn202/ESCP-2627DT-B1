import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card, ErrorNote, Field, Input, Notice, SectionLabel, Select, Textarea } from "@/components/ui";

const meta: Meta = { title: "Core/Form & feedback" };
export default meta;

export const Fields: StoryObj = {
  render: () => (
    <Card className="flex max-w-md flex-col gap-4 p-5">
      <SectionLabel>Your details</SectionLabel>
      <Field label="Email">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Field label="Flat" hint="Picked from your invite link.">
        <Select defaultValue="4B">
          <option>4A</option>
          <option>4B</option>
        </Select>
      </Field>
      <Field label="What's wrong? (optional)">
        <Textarea placeholder="The pipe under my kitchen sink is dripping…" />
      </Field>
    </Card>
  ),
};

export const ErrorMessage: StoryObj = { render: () => <ErrorNote>{"That email and password don't match."}</ErrorNote> };
export const StatusNotice: StoryObj = { render: () => <Notice>{"Received, we're on it."}</Notice> };
export const CardSurface: StoryObj = { render: () => <Card className="max-w-sm p-5">A card: white surface, 1 px border, radius 12.</Card> };
