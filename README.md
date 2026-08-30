# FE-AA2 — Interactive 3D Experience

## What I Built

I built an interactive 3D web experience using React, Three.js, React Three Fiber, and Drei.

The experience features a 3D icosahedron displayed in a staged environment with lighting and shadows. Users can interact with the scene by changing the object's material color, switching between solid and wireframe modes, pausing or starting automatic rotation, and rotating and zooming the scene using orbit controls.

## Features

* Real-time 3D rendering in the browser
* Interactive material color changes
* Wireframe and solid rendering modes
* Automatic rotation controls
* Cursor-reactive animation
* Touch-friendly orbit controls
* Lighting and shadows
* Lazy-loaded 3D scene
* Suspense loading fallback
* Responsive mobile layout

## Performance Note

The project uses procedural geometry instead of a large 3D model, keeping the asset size small. The 3D scene is lazy-loaded using React.lazy and Suspense so the initial JavaScript load is reduced. The Canvas DPR is limited to reduce GPU usage, especially on high-resolution screens and mobile devices.

## What I Would Add With More Time

With more time, I would add multiple 3D models, environment customization, drag-and-drop model loading, compressed GLB assets using DRACO or Meshopt, improved reduced-motion detection, and performance monitoring for frame rate and GPU usage.

## Tech Stack

* React
* Vite
* Three.js
* React Three Fiber
* Drei

## Run Locally

```bash
npm.cmd install
npm.cmd run dev
```

## Build

```bash
npm.cmd run build
```
