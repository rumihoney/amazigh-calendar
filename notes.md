# main.js notes

## 3 Dimensions

Three directions:

- X = left and right (width)
- Y = up and down (height)
- Z = forward and backward (depth)

Since CSS mostly works with horizontal and vertical positioning, Three.js will position an object in all three directions rendering 3D.

## Three.js

Three.js is a js library e.g., using `Math.random();` to generate a random number instead of writing your own function. Three.js works similarly, except it provides tools for 3D graphics. Think of a Unity scene\*

## Three.js architecture:

### Scene

The environment containing my calendar.

```JavaScript
const scene = new THREE.Scene();
```

### Objects

The calendar geometry and materials

### Camera

What the viewer sees

```JavaScript
const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
```

- 50 → field of view
- window.innerWidth / window.innerHeight → weight-to-height ratio of the camera view
- 0.1 → nearest visible distance
- 1000 → farthest visible distance

### Lighting

It makes objects visible and gives them shading

### Renderer

Draws the 3D scene on website

```JavaScript
const renderer = new THREE.WebGLRenderer({
  antialias: true
});
```

- `antialias: true` → helps smooth the edges of objects so they don't look jagged

### Geometry

It defines the physical shape of an object

For example:

```JavaScript
const geometry = new THREE.CylinderGeometry(
  5,
  5,
  1,
  64
);
```

The arguments:

- 5 → top radius
- 5 → bottom radius
- 1 → height
- 64 → number of radial segments

### Materials

Materials determine what the surface of an object looks like

For example:

```JavaScript
const material = new THREE.MeshStandardMaterial({
  color: "#5B62DE"
});
```

This creates a material with a winter season color close to blue

To turn geometry and material into a visible object → combine them

```JavaScript
const mesh = new THREE.Mesh(geometry, material); // shape + surface
```
