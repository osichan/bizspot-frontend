declare const ukraineBoundary: {
  type: 'Feature';
  properties: { name: string };
  geometry: {
    type: 'MultiPolygon' | 'Polygon';
    coordinates: number[][][][];
  };
};

export default ukraineBoundary;
