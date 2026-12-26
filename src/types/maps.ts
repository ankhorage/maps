import type { SharedRefType } from 'expo';

export interface MapCoordinate {
  readonly latitude: number;
  readonly longitude: number;
}

export interface MapCamera {
  readonly center: MapCoordinate;
  readonly zoom?: number;
  readonly bearing?: number;
  readonly pitch?: number;
}

export interface MapMarker {
  readonly id: string;
  readonly coordinate: MapCoordinate;
  readonly title?: string;
  readonly description?: string;
  /** Custom artwork for this marker. Markers without it use the provider's default pin. */
  readonly appearance?: MapMarkerAppearance;
}

/** A filled, closed geographic boundary. Coordinates repeat the first point at the end. */
export interface MapPolygon {
  /** Stable and unique among all map overlays. */
  readonly id: string;
  readonly coordinates: readonly MapCoordinate[];
  readonly fill: MapFillStyle;
  readonly line?: MapLineStyle;
}

/** A geographic path rendered without a fill. */
export interface MapPolyline {
  /** Stable and unique among all map overlays. */
  readonly id: string;
  readonly coordinates: readonly MapCoordinate[];
  readonly line: MapLineStyle;
}

/** Provider-independent solid fill styling. Colors use the common `#RRGGBB` notation. */
export interface MapFillStyle {
  readonly color: string;
  /**
   * Fill alpha from `0` (transparent) to `1` (opaque). Defaults to `1`. Finite values outside the
   * range are clamped to it; non-finite values count as `1`. Apple Maps and Google Maps apply it in
   * steps of 1/255 and only to `#RRGGBB` colors.
   */
  readonly opacity?: number;
}

/** Provider-independent solid line styling. Width is expressed in display points. */
export interface MapLineStyle {
  readonly color: string;
  readonly width?: number;
  /** Line alpha, independent of the fill. Same range and rules as `MapFillStyle.opacity`. */
  readonly opacity?: number;
}

/**
 * Provider-independent marker artwork. The symbol and colors are part of the images, so every
 * provider renders them identically. Images must be square; they are displayed at 50×50
 * density-independent points.
 */
export interface MapMarkerAppearance {
  readonly imageUri: string;
  /** Shown instead of `imageUri` while the marker is the `selectedMarkerId`. */
  readonly selectedImageUri: string;
  /** Point of the image placed on the coordinate. Defaults to the bottom center. */
  readonly anchor?: MapMarkerAnchor;
}

/** Normalized image point: `(0, 0)` is the top-left corner and `(1, 1)` the bottom-right one. */
export interface MapMarkerAnchor {
  readonly x: number;
  readonly y: number;
}

/**
 * A request to move the camera after mount. It is applied once each time `requestId` changes, so
 * user gestures are never overridden and the same place can be targeted again with a new id.
 */
export interface MapCameraTarget {
  readonly requestId: string | number;
  readonly center: MapCoordinate;
  readonly zoom: number;
}

export interface MapCameraChangeEvent {
  readonly camera: MapCamera;
}

export interface MapMarkerPressEvent {
  readonly marker: MapMarker;
}

export type MapDimension = number | `${number}%`;

export interface MapViewStyle {
  readonly width?: MapDimension;
  readonly height?: MapDimension;
  readonly flex?: number;
}

export interface MapWebConfiguration {
  readonly styleUrl: string;
  readonly workerUrl: string;
}

/** Host-owned resources required by the native providers. */
export interface MapNativeConfiguration {
  /**
   * Loaded native images keyed by the URI used in marker appearances, for example from
   * `Image.loadAsync` of `expo-image`. Apple Maps scales each image to 50×50 points. Google Maps
   * draws the bitmap at its pixel size, so load it at 50 × the device pixel ratio. A marker whose
   * current image is not in this record yet is not drawn until it is.
   */
  readonly markerImages: Readonly<Record<string, SharedRefType<'image'>>>;
}

export interface MapViewProps {
  /**
   * Set to `false` to suppress user camera gestures and marker interaction. Defaults to `true`.
   * The value can change after mount without remounting the map. On iOS, Expo Maps has no Apple Maps
   * camera-gesture setting, so touches are blocked at the React Native view boundary; that behavior
   * has not been verified on an iOS device or simulator.
   */
  readonly interactive?: boolean;
  readonly initialCamera?: MapCamera;
  readonly markers?: readonly MapMarker[];
  readonly polygons?: readonly MapPolygon[];
  readonly polylines?: readonly MapPolyline[];
  /** Marker drawn with its `selectedImageUri`. The host usually updates it from `onMarkerPress`. */
  readonly selectedMarkerId?: string;
  /**
   * Recenter the mounted map. Apple Maps also resets bearing and pitch to a flat north-up view;
   * Google Maps and MapLibre keep the current ones.
   */
  readonly cameraTarget?: MapCameraTarget;
  /** Required on iOS and Android when any marker has an `appearance`. */
  readonly native?: MapNativeConfiguration;
  readonly style?: MapViewStyle;
  readonly web?: MapWebConfiguration;
  readonly onCameraChange?: (event: MapCameraChangeEvent) => void;
  readonly onMarkerPress?: (event: MapMarkerPressEvent) => void;
}

export type MapsPlatform = 'native' | 'web';

export type MapViewComponent<TElement> = (props: MapViewProps) => TElement;

export interface MapsAdapter<TElement> {
  readonly platform: MapsPlatform;
  readonly MapView: MapViewComponent<TElement>;
}
