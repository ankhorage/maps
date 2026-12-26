/*** Resolve a portable overlay opacity into a finite alpha from `0` to `1`, defaulting to opaque. */
export function resolveOverlayOpacity(opacity: number | undefined): number {
  return opacity === undefined || !Number.isFinite(opacity) ? 1 : Math.min(Math.max(opacity, 0), 1);
}
