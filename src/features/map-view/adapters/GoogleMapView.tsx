import { GoogleMaps } from 'expo-maps';
import { type ReactElement, useCallback, useRef, useState } from 'react';

import type { MapCameraTarget, MapViewProps, MapViewStyle } from '../../../types/maps.js';
import { findMapMarker } from './findMapMarker.js';
import { fromExpoCamera } from './fromExpoCamera.js';
import { toExpoCameraPosition } from './toExpoCameraPosition.js';
import { toGoogleMapsInteractionProps } from './toGoogleMapsInteractionProps.js';
import { toGoogleMapsMarkers } from './toGoogleMapsMarkers.js';
import { toGoogleMapsOverlays } from './toGoogleMapsOverlays.js';
import { useCameraTarget } from './useCameraTarget.js';

const DEFAULT_NATIVE_STYLE: MapViewStyle = { flex: 1 };

/*** Render the Google Maps implementation from portable map props. */
export function GoogleMapView(props: MapViewProps): ReactElement {
  const {
    interactive,
    markers = [],
    polygons = [],
    polylines = [],
    style,
    onCameraChange,
    onMarkerPress,
  } = props;
  const mapRef = useRef<GoogleMaps.MapView>(null);
  const [cameraPosition] = useState(() =>
    toExpoCameraPosition(props.cameraTarget ?? props.initialCamera),
  );
  const moveCamera = useCallback((target: MapCameraTarget) => {
    if (mapRef.current === null) return false;
    // The animation promise rejects when a user gesture or a newer target interrupts it.
    mapRef.current.setCameraPosition(toExpoCameraPosition(target)).catch(() => undefined);
    return true;
  }, []);
  useCameraTarget(props.cameraTarget, moveCamera);

  return (
    <GoogleMaps.View
      ref={mapRef}
      {...(cameraPosition === undefined ? {} : { cameraPosition })}
      {...toGoogleMapsInteractionProps(interactive)}
      style={style ?? DEFAULT_NATIVE_STYLE}
      markers={toGoogleMapsMarkers(markers, props.selectedMarkerId, props.native)}
      {...toGoogleMapsOverlays(polygons, polylines)}
      onCameraMove={(event) => {
        onCameraChange?.({ camera: fromExpoCamera(event) });
      }}
      onMarkerClick={(event) => {
        if (interactive === false) return;
        const marker = findMapMarker(markers, event.id);
        if (marker !== undefined) onMarkerPress?.({ marker });
      }}
    />
  );
}
