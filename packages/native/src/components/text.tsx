import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from "react-native";
import { useTheme } from "../theme/provider";
import type { FontRole } from "../theme/font";
import { resolveFontFamily } from "../theme/font";
import type { NoirlyTokens } from "../theme/tokens";

export type TextVariant =
  | "displayXl"
  | "displayLg"
  | "pageTitle"
  | "sectionTitle"
  | "statValue"
  | "lede"
  | "body"
  | "copy"
  | "label"
  | "eyebrow"
  | "meta"
  | "monoLabel"
  | "button";

export type TextTone =
  | "default"
  | "secondary"
  | "muted"
  | "accent"
  | "positive"
  | "negative"
  | "destructive"
  | "inverse";

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  tone?: TextTone;
  /** Uppercases eyebrow-style labels without the caller restating it. */
  uppercase?: boolean;
  weight?: TextStyle["fontWeight"];
}

function toneColor(tone: TextTone, tokens: NoirlyTokens): string {
  const { color } = tokens;
  switch (tone) {
    case "secondary":
      return color.textSecondary;
    case "muted":
      return color.textMuted;
    case "accent":
      return color.accent;
    case "positive":
      return color.positive;
    case "negative":
      return color.negative;
    case "destructive":
      return color.destructive;
    case "inverse":
      return color.accentInk;
    default:
      return color.text;
  }
}

/** Variants that are uppercase by definition in this system. */
const ALWAYS_UPPER: ReadonlySet<TextVariant> = new Set(["eyebrow", "monoLabel"]);

const VARIANT_ROLE: Record<TextVariant, FontRole> = {
  displayXl: "display",
  displayLg: "display",
  pageTitle: "display",
  sectionTitle: "display",
  statValue: "display",
  lede: "sans",
  body: "sans",
  copy: "sans",
  label: "sans",
  eyebrow: "mono",
  meta: "mono",
  monoLabel: "mono",
  button: "mono",
};

/** Default face weight when the caller does not pass `weight` — mirrors web CSS. */
const VARIANT_WEIGHT: Partial<Record<TextVariant, number>> = {
  displayXl: 700,
  displayLg: 700,
  pageTitle: 600,
  sectionTitle: 600,
  statValue: 600,
};

/**
 * Every piece of text in the system.
 *
 * Variants map one-to-one onto the web type scale (`.display-lg`, `.lede`,
 * `.meta`, `.eyebrow`, …) so a screen reads the same in both codebases. The
 * `style` prop still wins, since it is applied last.
 *
 * Weight is resolved to a *static face file* (see `resolveFontFamily`) rather
 * than left as a CSS `fontWeight` on a shared family — Google Fonts static
 * builds register Medium/SemiBold as separate families.
 */
export function Text({
  variant = "body",
  tone = "default",
  uppercase,
  weight,
  style,
  ...props
}: TextProps) {
  const tokens = useTheme();
  const base = tokens.type[variant];
  const upper = uppercase ?? ALWAYS_UPPER.has(variant);
  const role = VARIANT_ROLE[variant];
  const resolvedWeight = weight ?? VARIANT_WEIGHT[variant] ?? 400;
  const fontFamily = resolveFontFamily(role, resolvedWeight);

  return (
    <RNText
      {...props}
      style={[
        base,
        { color: toneColor(tone, tokens), fontFamily },
        upper && { textTransform: "uppercase" as const },
        style,
      ]}
    />
  );
}
