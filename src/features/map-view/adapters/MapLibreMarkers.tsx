import type { ReactElement } from 'react';
import { Marker } from 'react-map-gl/maplibre';

import type { MapMarker, MapMarkerPressEvent } from '../../../types/maps.js';
import { toMapLibreMarkerProps } from './toMapLibreMarkerProps.js';

/*** Render portable markers through MapLibre without changing their existing interaction contract. */
export function MapLibreMarkers({
  interactive,
  markers,
  selectedMarkerId,
  onMarkerPress,
}: {
  readonly interactive: boolean | undefined;
  readonly markers: readonly MapMarker[];
  readonly selectedMarkerId: string | undefined;
  readonly onMarkerPress: ((event: MapMarkerPressEvent) => void) | undefined;
}): ReactElement[] {
  return markers.map((marker) => {
    const { key, markerProps, image } = toMapLibreMarkerProps(marker, selectedMarkerId);
    return (
      <Marker
        key={key}
        {...markerProps}
        {...(interactive === false
          ? {}
          : {
              onClick: (event) => {
                event.originalEvent.stopPropagation();
                onMarkerPress?.({ marker });
              },
            })}
      >
        {image === undefined ? null : <img {...image} />}
      </Marker>
    );
  });
}
