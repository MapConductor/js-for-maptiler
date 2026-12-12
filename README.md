# @mapconductor/js-for-maptiler

The framework-independent half of the MapConductor MapTiler provider:
controller, overlay renderers and layers, designs, view state and
zoom/altitude conversion. UI bindings add only a map view on top:
`@mapconductor/vue-for-maptiler` today, `react-for-maptiler` later
(see `../VUE_PORT.md`).

Moved out of react-for-maptiler without behaviour changes. Until react-for-maptiler
is switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.
`./state` is the native-safe entry (view state and designs, no `maplibre-gl`).

```shell
npm run build   # tsup + style.css (maplibre-gl's; MapTiler renders through MapLibre)
npm test        # node:test cases, no DOM or WebGL needed
```
