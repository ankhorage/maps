/*** Map the portable `interactive` flag into the Apple Maps controls and selection settings that Expo Maps exposes. Camera gestures cannot be switched off through Expo Maps, so the native adapter withholds touches with a stable wrapper view instead. */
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
