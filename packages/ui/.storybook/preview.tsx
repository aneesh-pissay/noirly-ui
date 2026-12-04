import type { Preview } from "@storybook/react";
import { NOIRLY_THEMES } from "../src/themes/index.js";
import { ThemeStyles } from "../src/themes/ThemeStyles.js";
import "./preview.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: { disable: true },
  },
  globalTypes: {
    scheme: {
      description: "Colour scheme",
      toolbar: {
        title: "Scheme",
        items: [
          { value: "dark", title: "Dark" },
          { value: "light", title: "Light" },
        ],
        dynamicTitle: true,
      },
    },
    palette: {
      description: "Accent palette",
      toolbar: {
        title: "Palette",
        items: NOIRLY_THEMES.map((t) => ({ value: t.id, title: t.name })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { scheme: "dark", palette: "gold" },
  decorators: [
    (Story, context) => {
      const scheme = context.globals.scheme === "light" ? "" : "dark";
      return (
        <div className={scheme}>
          <ThemeStyles themeId={context.globals.palette ?? "gold"} />
          <div className="min-h-dvh bg-[var(--bg)] text-[var(--text)]">
            <Story />
          </div>
        </div>
      );
    },
  ],
};

export default preview;
