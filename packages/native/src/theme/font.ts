/**
 * Static face files shipped by the host app (`src/assets/fonts`).
 *
 * Google Fonts static builds register intermediate weights as *separate*
 * families ("Hanken Grotesk Medium", subfamily Regular) rather than one family
 * with multiple weights. React Native therefore cannot do
 * `fontFamily: "HankenGrotesk"` + `fontWeight: "500"` — it has to address the
 * PostScript name of the face file directly. Android matches that name to the
 * filename (sans `.ttf`); iOS matches the PostScript name inside the file.
 *
 * Keep the filenames in the app identical to these strings.
 */
export const fontFace = {
  display: {
    400: "Fraunces72pt-Regular",
    600: "Fraunces72pt-SemiBold",
    700: "Fraunces72pt-Bold",
  },
  sans: {
    400: "HankenGrotesk-Regular",
    500: "HankenGrotesk-Medium",
    600: "HankenGrotesk-SemiBold",
    700: "HankenGrotesk-Bold",
  },
  mono: {
    400: "JetBrainsMono-Regular",
    500: "JetBrainsMono-Medium",
    600: "JetBrainsMono-SemiBold",
    700: "JetBrainsMono-Bold",
  },
} as const;

export type FontRole = keyof typeof fontFace;
export type FontWeightKey = 400 | 500 | 600 | 700;

/** Logical roles — prefer `resolveFontFamily` when a weight is known. */
export const font = {
  display: fontFace.display[600],
  sans: fontFace.sans[400],
  mono: fontFace.mono[400],
} as const;

function coerceWeight(weight: string | number | undefined): FontWeightKey {
  const n = typeof weight === "string" ? Number.parseInt(weight, 10) : weight;
  if (n === 500 || n === 600 || n === 700 || n === 400) return n;
  if (n == null || Number.isNaN(n)) return 400;
  if (n >= 650) return 700;
  if (n >= 550) return 600;
  if (n >= 450) return 500;
  return 400;
}

/**
 * Pick the bundled static face for a role + weight. Intermediate weights that
 * the role does not ship (e.g. display has no 500) snap to the nearest face.
 */
export function resolveFontFamily(
  role: FontRole,
  weight: string | number | undefined = 400,
): string {
  const w = coerceWeight(weight);
  const faces = fontFace[role];
  if (w in faces) return faces[w as keyof typeof faces];
  if (w === 500) return faces[400];
  return faces[400];
}
