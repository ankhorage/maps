import { AppleMaps } from 'expo-maps';
import { type ReactElement, useCallback, useRef, useState } from 'react';
import { View } from 'react-native';

import type { MapCameraTarget, MapViewProps, MapViewStyle } from '../../../types/maps.js';
import { findMapMarker } from './findMapMarker.js';
import { fromExpoCamera } from './fromExpoCamera.js';
import { toAppleMapsContainerProps } from './toAppleMapsContainerProps.js';
import { toAppleMapsInteractionProps } from './toAppleMapsInteractionProps.js';
import { toAppleMapsMarkerProps } from './toAppleMapsMarkerProps.js';
import { toAppleMapsOverlays } from './toAppleMapsOverlays.js';
import { toExpoCameraPosition } from './toExpoCameraPosition.js';
import { useCameraTarget } from './useCameraTarget.js';

const FILL_STYLE: MapViewStyle = { width: '100%', height: '100%' };

/*** Render the Apple Maps implementation from portable map props. The wrapper `View` is always present so changing `interactive` updates `pointerEvents` instead of remounting the native map. */
export function AppleMapView(props: MapViewProps): ReactElement {
  const {
    interactive,
    markers = [],
    polygons = [],
    polylines = [],
    style,
    onCameraChange,
    onMarkerPress,
  } = props;
  const isInteractive = interactive !== false;
  const mapRef = useRef<AppleMaps.MapView>(null);
  const [cameraPosition] = useState(() =>
    toExpoCameraPosition(props.cameraTarget ?? props.initialCamera),
  );
  const moveCamera = useCallback((target: MapCameraTarget) => {
    if (mapRef.current === null) return false;
    void mapRef.current.setCameraPosition(toExpoCameraPosition(target));
    return true;
  }, []);
  useCameraTarget(props.cameraTarget, moveCamera);

  const pressMarker = (markerId: string | undefined) => {
    if (!isInteractive) return;
    const marker = findMapMarker(markers, markerId);
    if (marker !== undefined) onMarkerPress?.({ marker });
  };

  // Expo Maps 58 exposes no Apple Maps camera-gesture switch, so touches are withheld at the React
  // Native view boundary while interaction is disabled. This is not verified on iOS hardware.
  return (
    <View {...toAppleMapsContainerProps(interactive, style)}>
      <AppleMaps.View
        ref={mapRef}
        {...(cameraPosition === undefined ? {} : { cameraPosition })}
        {...toAppleMapsInteractionProps(interactive)}
        {...toAppleMapsMarkerProps(markers, props.selectedMarkerId, props.native)}
        {...toAppleMapsOverlays(polygons, polylines)}
        style={FILL_STYLE}
        onCameraMove={(event) => {
          onCameraChange?.({ camera: fromExpoCamera(event) });
        }}
        onMarkerClick={(event) => {
          pressMarker(event.id);
        }}
        onAnnotationClick={(event) => {
          pressMarker(event.id);
        }}
      />
    </View>
  );
}
