// The framework-independent half of the MapTiler provider: controller, overlay
// renderers, layers, designs and view state. A UI binding (`vue-for-maptiler`,
// and later `react-for-maptiler`) adds only its map view component on top.
// See VUE_PORT.md.
//
// Moved out of react-for-maptiler without changes, except that
// `useMapTilerViewState` (a React hook) stays with the React binding.
export { MapTilerProvider } from './MapTilerProvider';
export { MapTilerViewController } from './MapTilerViewController';
export { MapTilerDesign } from './MapTilerDesign';
export { MapTilerViewState } from './MapTilerViewState';
export type { MapTilerMapDesignType } from './MapTilerDesign';
export type { MapTilerViewStateInterface, MapTilerViewStateParams } from './MapTilerViewState';
export type { MapTilerConfig } from './MapTilerProvider';
export { ZoomAltitudeConverter } from './zoom/ZoomAltitudeConverter';

// MapTiler renders through MapLibre GL JS. MapLibre GL JS v6 ships ESM-only and
// loads its Web Worker from a real URL. With a bundler (Vite, webpack, esbuild,
// Rollup) that URL must be provided once before the first map is created.
// Re-exported here so consumers can configure it without adding `maplibre-gl` as
// a direct dependency. See the README for the per-bundler snippet.
export { setWorkerUrl as setMapTilerWorkerUrl } from 'maplibre-gl';
