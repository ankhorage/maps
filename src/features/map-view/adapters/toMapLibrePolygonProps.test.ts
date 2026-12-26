import { describe, expect, test } from 'bun:test';

import { toMapLibrePolygonProps } from './toMapLibrePolygonProps.js';

describe('toMapLibrePolygonProps', () => {
  test('maps a portable polygon into a GeoJSON fill and styled outline', () => {
    expect(
      toMapLibrePolygonProps({
        id: 'catchment',
        coordinates: [
          { latitude: 47.3769, longitude: 8.5417 },
          { latitude: 47.377, longitude: 8.542 },
          { latitude: 47.3769, longitude: 8.5417 },
        ],
        fill: { color: '#b8d5ff' },
        line: { color: '#2673dd', width: 2 },
      }),
    ).toEqual({
      source: {
        id: 'polygon:catchment',
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [8.5417, 47.3769],
                [8.542, 47.377],
                [8.5417, 47.3769],
              ],
            ],
          },
        },
      },
      fillLayer: {
        id: 'polygon:catchment:fill',
        type: 'fill',
        paint: { 'fill-color': '#b8d5ff' },
      },
      lineLayer: {
        id: 'polygon:catchment:line',
        type: 'line',
        paint: { 'line-color': '#2673dd', 'line-width': 2 },
      },
    });
  });
});

describe('toMapLibrePolygonProps opacity', () => {
  test('maps zero and fractional opacity into independent fill and outline paint', () => {
    const { fillLayer, lineLayer } = toMapLibrePolygonProps({
      id: 'catchment',
      coordinates: [],
      fill: { color: '#b8d5ff', opacity: 0.5 },
      line: { color: '#2673dd', opacity: 0 },
    });

    expect(fillLayer.paint).toEqual({ 'fill-color': '#b8d5ff', 'fill-opacity': 0.5 });
    expect(lineLayer?.paint).toEqual({ 'line-color': '#2673dd', 'line-opacity': 0 });
  });
});
