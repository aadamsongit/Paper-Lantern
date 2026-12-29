# Reading the 3D lantern: where to start

Don't start with the math. Most of the mathy-looking code is in the **shaders**: the long text blocks at lines 80, 94 and 213 of `index.html`. Treat those like a finished painting for now. You know what they do from looking at the lantern; how they work can come much later.

## The five parts of every three.js scene

1. **Renderer**: the canvas that draws.
2. **Scene**: the container everything goes in.
3. **Camera**: where you're looking from.
4. **Mesh**: a shape (geometry) plus a surface (material). That's the lantern.
5. **Loop**: a function that runs every frame and changes things a little (`tick`, line 276).

That's the whole structure. React Three Fiber is the same five parts written as React.

## Map of `index.html`

| Line | Section | What it is |
|---|---|---|
| 1–47 | setup | three.js loaded, renderer, scene, camera |
| 49 | lantern body | the chochin shape spun on a lathe, the photo wrapped on, the glow shader |
| 151 | the space | floor and backdrop, light on the floor, reflection |
| 249 | bloom | the soft glow pass |
| 256 | interaction | cursor tracking |
| 276 | `tick` | every frame: flame flicker, float, turning, camera, draw |

## First exercise (about 5 minutes, no math)

Change one number, save, refresh the page, see what moves. Put it back after.

- **Line 47** `camera.position.set(0, 0.0, 8.4)`: change `8.4` to `5`. The camera moves closer.
- **Line 50** `R = 1.0`: try `1.3`. The lantern gets wider.
- **Line 288**: change `0.10` to `0.4`. The float gets big and silly.

Each time, name which of the five parts the number belongs to. That's how to get your bearings in a scene.

To run it: from `design/prototypes`, `python -m http.server 8767`, then open http://127.0.0.1:8767/part-1-3d-lantern/

## How it maps to React Three Fiber

| In this file (three.js) | In R3F |
|---|---|
| `new WebGLRenderer`, `Scene`, `PerspectiveCamera` | one `<Canvas>` |
| `new Mesh(bodyGeo, bodyMat)` | `<mesh><latheGeometry/><shaderMaterial/></mesh>` |
| `setAnimationLoop(() => …)` / `tick` | `useFrame(() => …)` inside a component |
| `TextureLoader().load(...)` | `useTexture(...)` |
| `EffectComposer` + `UnrealBloomPass` | `<EffectComposer><Bloom/></EffectComposer>` |
| the hand-built reflection blur | drei's `<MeshReflectorMaterial>` |

Next step after this: port the lantern body into a `<Lantern />` component in the app.
