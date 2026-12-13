/*** Map the portable `interactive` flag into Apple Maps settings. Expo Maps retains omitted SwiftUI view props after an update, so enabled settings are sent explicitly to restore its defaults after interaction is re-enabled. Camera gestures still require the stable React Native wrapper boundary. */
export function toAppleMapsInteractionProps(interactive: boolean | undefined): {
  readonly uiSettings: { readonly togglePitchEnabled: boolean };
  readonly properties: { readonly selectionEnabled: boolean };
} {
  const isInteractive = interactive !== false;
  return {
    uiSettings: { togglePitchEnabled: isInteractive },
    properties: { selectionEnabled: isInteractive },
  };
}
