declare namespace NodeJS {
  interface ProcessEnv {
    readonly NODE_ENV: 'development' | 'production' | 'test';
    readonly REACT_APP_API_BASE_URL?: string;
  }
}

declare module '*.geojson' {
  const value: {
    type: 'Feature';
    properties: Record<string, unknown>;
    // coordinates shape varies: Polygon = number[][][], MultiPolygon = number[][][][]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    geometry: { type: string; coordinates: any };
  };
  export default value;
}
