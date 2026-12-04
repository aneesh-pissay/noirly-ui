export interface ThemePalette {
  bg: string;
  surface: string;
  text: string;
  accent: string;
  accentInk: string;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  light: ThemePalette;
  dark: ThemePalette;
}

/**
 * One graphite ramp under every palette.
 *
 * A palette used to tint the whole page: forest was green-black, violet was
 * purple-black. People sit in these apps for an hour at a time, so the
 * surfaces stay neutral and a palette now changes only the accent: the one
 * lit thing on the desk. `bg`, `surface` and `text` are still part of
 * `ThemePalette` so existing callers and the contrast gate keep working; they
 * are the same graphite values for every theme.
 */
const GRAPHITE_LIGHT = { bg: "#fafafa", surface: "#ffffff", text: "#171717" } as const;
const GRAPHITE_DARK = { bg: "#141415", surface: "#19191b", text: "#ededed" } as const;

function palette(
  id: string,
  name: string,
  light: { accent: string; accentInk: string },
  dark: { accent: string; accentInk: string },
): ThemeDefinition {
  return {
    id,
    name,
    light: { ...GRAPHITE_LIGHT, ...light },
    dark: { ...GRAPHITE_DARK, ...dark },
  };
}

export const NOIRLY_THEMES: ThemeDefinition[] = [
  palette("blue", "Ocean Blue", { accent: "#1d4ed8", accentInk: "#ffffff" }, { accent: "#7ca6ff", accentInk: "#06121f" }),
  palette("gold", "Warm Gold", { accent: "#7a5e00", accentInk: "#ffffff" }, { accent: "#ffe66d", accentInk: "#1a1600" }),
  palette("forest", "Forest Green", { accent: "#047857", accentInk: "#ffffff" }, { accent: "#34d399", accentInk: "#052e1f" }),
  palette("coral", "Coral Ember", { accent: "#c2410c", accentInk: "#ffffff" }, { accent: "#ff8a7a", accentInk: "#2a0a06" }),
  palette("violet", "Soft Violet", { accent: "#6d28d9", accentInk: "#ffffff" }, { accent: "#a78bfa", accentInk: "#1a0a2e" }),
  palette("teal", "Deep Teal", { accent: "#0f766e", accentInk: "#ffffff" }, { accent: "#2dd4bf", accentInk: "#042f2e" }),
  palette("rose", "Rose Quartz", { accent: "#be123c", accentInk: "#ffffff" }, { accent: "#fb7185", accentInk: "#2a0610" }),
];

export const DEFAULT_THEME_ID = "gold";

export const THEME_IDS = NOIRLY_THEMES.map((t) => t.id);

export function isValidThemeId(id: string): id is (typeof THEME_IDS)[number] {
  return THEME_IDS.includes(id as (typeof THEME_IDS)[number]);
}

export function getTheme(id: string): ThemeDefinition | undefined {
  return NOIRLY_THEMES.find((t) => t.id === id);
}

function hexToRgb(hex: string): string {
  const h = hex.replace("#", "");
  return `${parseInt(h.slice(0, 2), 16)} ${parseInt(h.slice(2, 4), 16)} ${parseInt(h.slice(4, 6), 16)}`;
}

function softAccent(hex: string, opacity: number): string {
  return `rgb(${hexToRgb(hex)} / ${opacity})`;
}

export function buildThemeCss(theme: ThemeDefinition): string {
  const { light: l, dark: d } = theme;

  // Shared by both schemes: shadcn-compatible aliases and retired effect
  // tokens. The retired ones stay defined (as flat values) so an app that
  // still reads them renders a plain surface instead of an unset variable.
  const aliases = `
  --background: var(--bg);
  --foreground: var(--text);
  --card: var(--surface);
  --card-foreground: var(--text);
  --popover: var(--surface);
  --popover-foreground: var(--text);
  --primary: var(--text);
  --primary-foreground: var(--bg);
  --secondary: var(--surface-2);
  --secondary-foreground: var(--text);
  --muted: var(--surface-2);
  --muted-foreground: var(--text-muted);
  --accent-foreground: var(--accent-ink);
  --border: var(--hairline);
  --input: var(--hairline-strong);
  --ring: var(--accent);
  --card-gradient: var(--surface);
  --card-sheen: none;
  --glow: transparent;
  --grain-opacity: 0;`;

  return `:root {
  --bg: ${l.bg};
  --bg-deep: #f4f4f5;
  --surface: ${l.surface};
  --surface-2: #f4f4f5;
  --surface-3: #ececee;
  --text: ${l.text};
  --text-secondary: #525252;
  --text-muted: #6b6b6b;
  --hairline: rgb(${hexToRgb(l.text)} / 0.08);
  --hairline-strong: rgb(${hexToRgb(l.text)} / 0.14);
  --accent: ${l.accent};
  --accent-ink: ${l.accentInk};
  --accent-soft: ${softAccent(l.accent, 0.08)};
  --elev-1: 0 1px 2px rgb(0 0 0 / 0.05);
  --elev-2: 0 8px 24px rgb(0 0 0 / 0.06), 0 1px 2px rgb(0 0 0 / 0.04);
  --elev-3: 0 16px 40px rgb(0 0 0 / 0.08), 0 1px 2px rgb(0 0 0 / 0.04);
  --destructive: #dc2626;
  --positive: #16a34a;
  --negative: #b45309;${aliases}
}
.dark {
  --bg: ${d.bg};
  --bg-deep: #0f0f10;
  --surface: ${d.surface};
  --surface-2: #232325;
  --surface-3: #2b2b2e;
  --text: ${d.text};
  --text-secondary: #a1a1a6;
  --text-muted: #8a8a90;
  --hairline: rgb(${hexToRgb(d.text)} / 0.08);
  --hairline-strong: rgb(${hexToRgb(d.text)} / 0.14);
  --accent: ${d.accent};
  --accent-ink: ${d.accentInk};
  --accent-soft: ${softAccent(d.accent, 0.1)};
  --elev-1: none;
  --elev-2: 0 12px 32px rgb(0 0 0 / 0.4);
  --elev-3: 0 24px 56px rgb(0 0 0 / 0.5);
  --destructive: #e5484d;
  --positive: #4cc38a;
  --negative: #e5a05c;${aliases}
}`;
}
