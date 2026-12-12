// Native-safe entry point: only the plain-data view state and design types, with no static
// import of `maplibre-gl` (the web-only renderer MapTiler draws through). The root barrel
// pulls in `MapTilerProvider` and re-exports `setWorkerUrl` from `maplibre-gl` itself --
// fine for bundlers targeting a browser, but Metro/Hermes evaluates that eagerly and
// `maplibre-gl` needs browser globals (window, document) that do not exist in React Native.
// react-for-maptiler's `./state` (used by reactnative-for-maptiler) re-exports from here.
// (`MapTilerDesign` imports the web SDK for types only.)
export { MapTilerDesign, type MapTilerMapDesignType } from './MapTilerDesign';
export {
  MapTilerViewState,
  type MapTilerViewStateInterface,
  type MapTilerViewStateParams,
} from './MapTilerViewState';
