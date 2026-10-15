"use client";

import { useServerInsertedHTML } from "next/navigation";
import { buildThemeBootScript, getThemeCssMap } from "./palette.js";

/**
 * Injects the palette boot script into the SSR HTML stream outside the
 * React tree, so React 19 does not warn about a <script> in a component.
 */
export function ThemeBootScript({
  themeId,
  nonce,
}: {
  themeId: string;
  nonce?: string;
}) {
  useServerInsertedHTML(() => (
    <script
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: buildThemeBootScript(themeId, getThemeCssMap()),
      }}
    />
  ));

  return null;
}
