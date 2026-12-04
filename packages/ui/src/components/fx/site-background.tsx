/**
 * Page background.
 *
 * One fixed, flat layer of --bg at z-index -1. It used to stack drifting
 * accent blobs, a grid, a vignette and grain; those are gone, and the element
 * stays so layouts that render it keep the same stacking.
 */
export function SiteBackground() {
  return <div aria-hidden className="site-bg" />;
}
