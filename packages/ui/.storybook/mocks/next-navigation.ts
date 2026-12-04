let pathname = "/accounts";

export function usePathname() {
  return pathname;
}

export function setStorybookPathname(next: string) {
  pathname = next;
}

/** No streaming SSR in Storybook: the theme styles are rendered directly. */
export function useServerInsertedHTML(_callback: () => unknown) {}
