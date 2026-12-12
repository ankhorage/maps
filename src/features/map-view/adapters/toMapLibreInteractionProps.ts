/*** Map the portable `interactive` flag into MapLibre's `interactive` map option. */
export function toMapLibreInteractionProps(
  interactive: boolean | undefined,
): Record<string, never> | { readonly interactive: false } {
  return interactive === false ? { interactive: false } : {};
}
