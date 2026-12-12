/*** Map the portable `interactive` flag into Google Maps gesture, control (including the compass, whose tap can reorient the camera) and selection settings. Settings are explicit in both states so a reactive update restores Expo Maps defaults. */
export function toGoogleMapsInteractionProps(interactive: boolean | undefined): {
  readonly uiSettings: {
    readonly scrollGesturesEnabled: boolean;
    readonly scrollGesturesEnabledDuringRotateOrZoom: boolean;
    readonly zoomGesturesEnabled: boolean;
    readonly rotationGesturesEnabled: boolean;
    readonly tiltGesturesEnabled: boolean;
    readonly zoomControlsEnabled: boolean;
    readonly mapToolbarEnabled: boolean;
    readonly compassEnabled: boolean;
  };
  readonly properties: { readonly selectionEnabled: boolean };
} {
  const isInteractive = interactive !== false;
  return {
    uiSettings: {
      scrollGesturesEnabled: isInteractive,
      scrollGesturesEnabledDuringRotateOrZoom: isInteractive,
      zoomGesturesEnabled: isInteractive,
      rotationGesturesEnabled: isInteractive,
      tiltGesturesEnabled: isInteractive,
      zoomControlsEnabled: isInteractive,
      mapToolbarEnabled: isInteractive,
      compassEnabled: isInteractive,
    },
    properties: { selectionEnabled: isInteractive },
  };
}
