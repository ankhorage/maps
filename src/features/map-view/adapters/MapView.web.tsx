import 'maplibre-gl/dist/maplibre-gl.css';

import type { ReactElement } from 'react';
import Map from 'react-map-gl/maplibre';

import type { MapCamera, MapViewProps, MapViewStyle } from '../../../types/maps.js';
import { MapLibreMarkers } from './MapLibreMarkers.js';
import { MapLibreOverlays } from './MapLibreOverlays.js';
import { toMapLibreInteractionProps } from './toMapLibreInteractionProps.js';
import { useMapLibreCamera } from './useMapLibreCamera.js';

const DEFAULT_WEB_STYLE: MapViewStyle = { width: '100%', height: '100%' };

/*** Render the portable map contract through MapLibre on the web. */
export function MapView({
  interactive,
  initialCamera,
  markers = [],
  polygons,
  polylines,
  selectedMarkerId,
  cameraTarget,
  style,
  web,
  onCameraChange,
  onMarkerPress,
}: MapViewProps): ReactElement {
  const cameraProps = useMapLibreCamera(initialCamera, cameraTarget);

  if (web === undefined) {
    throw new Error('@ankhorage/maps web MapView requires web.styleUrl and web.workerUrl.');
  }

  return (
    <Map
      {...cameraProps}
      {...toMapLibreInteractionProps(interactive)}
      mapStyle={web.styleUrl}
      workerUrl={web.workerUrl}
      style={style ?? DEFAULT_WEB_STYLE}
      onMove={(event) => {
        onCameraChange?.({ camera: fromMapLibreCamera(event.viewState) });
      }}
    >
      <MapLibreOverlays polygons={polygons} polylines={polylines} />
      <MapLibreMarkers
        interactive={interactive}
        markers={markers}
        selectedMarkerId={selectedMarkerId}
        onMarkerPress={onMarkerPress}
      />
    </Map>
  );
}

/*** Normalize a MapLibre view state into the portable map camera contract. */
function fromMapLibreCamera(viewState: {
  readonly longitude: number;
  readonly latitude: number;
  readonly zoom: number;
  readonly bearing: number;
  readonly pitch: number;
}): MapCamera {
  return {
    center: {
      latitude: viewState.latitude,
      longitude: viewState.longitude,
    },
    zoom: viewState.zoom,
    bearing: viewState.bearing,
    pitch: viewState.pitch,
  };
}
