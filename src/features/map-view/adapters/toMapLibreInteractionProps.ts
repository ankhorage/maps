/*** Map the portable `interactive` flag into MapLibre's reactive input-handler properties, which can be toggled after mount without recreating the map. Interactive maps keep the provider defaults. */
export function toMapLibreInteractionProps(interactive: boolean | undefined):
  | Record<string, never>
  | {
      readonly scrollZoom: false;
      readonly boxZoom: false;
      readonly dragRotate: false;
      readonly dragPan: false;
      readonly keyboard: false;
      readonly doubleClickZoom: false;
      readonly touchZoomRotate: false;
      readonly touchPitch: false;
    } {
  if (interactive !== false) return {};

  return {
    scrollZoom: false,
    boxZoom: false,
    dragRotate: false,
    dragPan: false,
    keyboard: false,
    doubleClickZoom: false,
    touchZoomRotate: false,
    touchPitch: false,
  };
}
