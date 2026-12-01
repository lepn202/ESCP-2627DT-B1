import type { Preview } from "@storybook/nextjs-vite";
import "../app/globals.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    backgrounds: {
      options: {
        app: { name: "App ground", value: "#F6F6F2" },
        card: { name: "Card", value: "#FFFFFF" },
      },
    },
    nextjs: { appDirectory: true },
    controls: { matchers: { color: /(background|color)$/i } },
  },
  initialGlobals: { backgrounds: { value: "app" } },
  tags: ["autodocs"],
};

export default preview;
