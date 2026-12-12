/*** Map the portable `interactive` flag into the Apple Maps controls and selection settings that Expo Maps exposes. */
export function toAppleMapsInteractionProps(interactive: boolean | undefined):
  | Record<string, never>
  | {
      readonly uiSettings: { readonly togglePitchEnabled: false };
      readonly properties: { readonly selectionEnabled: false };
    } {
  if (interactive !== false) return {};

  return {
    uiSettings: { togglePitchEnabled: false },
    properties: { selectionEnabled: false },
  };
}
