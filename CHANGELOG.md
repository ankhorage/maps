# @ankhorage/maps

## 0.6.0

### Minor Changes

- a9399f1: Add optional `opacity` (`0` to `1`, default `1`) to `MapFillStyle` and `MapLineStyle`, so polygon
  fills, polygon outlines and polylines can be translucent on Apple Maps, Google Maps and MapLibre.
  Existing opaque colors are unchanged.

## 0.5.0

### Minor Changes

- 8c1470b: Add portable polygon and polyline overlays with fill and line styling for Apple Maps, Google Maps, and MapLibre.

## 0.4.0

### Minor Changes

- c0f81dc: Add custom marker artwork with a selected presentation (`MapMarker.appearance`,
  `MapViewProps.selectedMarkerId`) on Apple Maps, Google Maps and MapLibre, and reactive camera
  recentering (`MapViewProps.cameraTarget`). On iOS and Android the host supplies the loaded marker
  images through `MapViewProps.native.markerImages`.

## 0.3.0

### Minor Changes

- 8776680: Add `MapViewProps.interactive` to render non-interactive maps that suppress user camera gestures and marker interaction. The flag can change after mount on every platform without remounting the map. Apple Maps camera gestures are suppressed through React Native `pointerEvents`, which has not been verified on iOS hardware.

## 0.2.3

### Patch Changes

- 1d10d9d: Upgrade the Expo Maps peer and development platform to Expo SDK 58.

## 0.2.2

### Patch Changes

- 270c184: Require the Expo Maps peer dependency for the React Native package entrypoint.

## 0.2.1

### Patch Changes

- 930f410: Add canonical repository metadata for package discovery and documentation.

## 0.2.0

### Minor Changes

- 3f4943c: Add automatically selected native Expo Maps and web MapLibre MapView implementations behind the shared maps contract.

## 0.1.0

### Minor Changes

- 40902b5: Establish the provider-neutral cross-platform maps adapter contract.
