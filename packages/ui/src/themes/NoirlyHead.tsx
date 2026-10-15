import { ThemeStyles } from "./ThemeStyles.js";
import { ThemeBootScript } from "./ThemeBootScript.js";

export type NoirlyHeadProps = {
  themeId: string;
  nonce?: string;
};

export function NoirlyHead({ themeId, nonce }: NoirlyHeadProps) {
  return (
    <>
      <ThemeStyles themeId={themeId} nonce={nonce} />
      <ThemeBootScript themeId={themeId} nonce={nonce} />
    </>
  );
}
