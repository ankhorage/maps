/*** Map the portable `interactive` flag into Google Maps gesture, control and selection settings. */
export function toGoogleMapsInteractionProps(interactive: boolean | undefined):
  | Record<string, never>
  | {
      readonly uiSettings: {
        readonly scrollGesturesEnabled: false;
        readonly scrollGesturesEnabledDuringRotateOrZoom: false;
        readonly zoomGesturesEnabled: false;
        readonly rotationGesturesEnabled: false;
        readonly tiltGesturesEnabled: false;
        readonly zoomControlsEnabled: false;
        readonly mapToolbarEnabled: false;
      };
      readonly properties: { readonly selectionEnabled: false };
    } {
  if (interactive !== false) return {};

  return {
    uiSettings: {
      scrollGesturesEnabled: false,
      scrollGesturesEnabledDuringRotateOrZoom: false,
      zoomGesturesEnabled: false,
      rotationGesturesEnabled: false,
      tiltGesturesEnabled: false,
      zoomControlsEnabled: false,
      mapToolbarEnabled: false,
    },
    properties: { selectionEnabled: false },
  };
}
