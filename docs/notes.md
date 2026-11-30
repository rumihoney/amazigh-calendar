# Amazigh Calendar

**Goal:** make an interactive multilingual visual representation of the amazigh agricultural calendar with popups and links describing the cultural and historical origins of the calendar.

**Multilingual aspect:** this calendar is scarcely documented online and the few available visual representations are either in Tifinagh script, latinized Amazigh languages or Arabic. By making an online interactive calendar in multiple languages, Amazigh folks who cannot read Tifinagh or Arabic will be able to understand the content. Moreover, there are over 20 Amazigh variants, this calendar will attempt to showcase the linguistic diversity of amazigh languages.

Last but not least, this project is also an attempt to bring awareness to the Indigenous people of North Africa and open the discussion on a topic I find rather interesting: how the Amazigh calendar is one of the last surviving remnants of the Julian Calendar still in use today.

The project is essentially made of five systems:

## Five systems

1. **3D environment** → The scene, camera, renderer and lighting.
2. **Calendar geometry** → The circular shapes that make up the seasons and months.
3. **Calendar labels** → The HTML text positioned over the calendar.
4. **Interactions** → The mouse controls and clickable popup descriptions and navigation bar.
5. **Animation and responsiveness** → The floating movement and browser resizing.

[Three.js](https://threejs.org/manual/) was used to achieve this project. Note that it is still in early development.

## Three.js

Three.js is a JavaScript library e.g., using `Math.random();` to generate a random number instead of writing your own function. Three.js works similarly, except it provides tools for 3D graphics. Think of a Unity scene.

## 3 Dimensions

Three directions:

- X = left and right (width)
- Y = up and down (height)
- Z = forward and backward (depth)

![XYZ axis and cube illustration](../resources/images/xyz%20_axis.png) [figure source](https://en.ac-illust.com/clip-art/26700400/xyz-axis-and-cube-illustration)

Since CSS mostly works with horizontal and vertical positioning, Three.js will position an object in all three directions rendering 3D.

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

It makes objects visible and gives them shading. In this project there are two light sources:

- Ambient Light → It illuminates objects from all directions.
- Directional Light → It comes from a particular direction like sunlight and gives the object more depth and shading.

### Renderer

A 3D renderer (or rendering engine) takes a 3D scene—including models, textures, lights, and camera angles—and calculates how light interacts with it to generate a 2D image or animation.

```JavaScript
const renderer = new THREE.WebGLRenderer({
  antialias: true
});
```

- `antialias: true` → helps smooth the edges of objects so they don't look jagged.

This calendar uses two different renderers:

- WebGLRenderer → 3D calendar geometry, colours, materials and lighting.
- CSS2D Renderer → HTML labels: season names, months names, nav bar, etc.

I needed to use two renderers because Three.js doesn't turn regular HTML text into 3D geometry. In this case, CSS2DRenderer is used to position the text elements over the 3D elements.

### Geometry

### Geometry defines the physical shape of an object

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

### Trigonometry recap

```JavaScript
label.position.set(
  radius * Math.cos(angle),
  height,
  -radius * Math.sin(angle),
);
```

![points on the axis](../resources/images/axis_points.png)[figure source](https://www.slideserve.com/kalani/13-2-angles-the-unit-circle-day-1?utm_source=chatgpt.com)

- radius = 2 → closer to the centre
- radius = 4 → further from the centre

For example:

- 0 radians = right side
- `Math.PI / 2` → top of the circle (90 degrees)
- `Math.PI` → left side of the circle (180 degrees)
- `Math.PI * 3 / 2` → bottom of the circle (270 degrees)
- `Math.PI * 1.5` → same as 3/2 = bottom of the circle (270 degrees)

In a nutshell:

- `radius * Math.cos(angle)` → calculate x coordinate/position
- `height` → y coordinate
- `-radius * Math.sin(angle)` → z coordinate

Note that it negative radius in order to match Three.js coordinate system because the z-axis is inverted in Three.js.

_Three.js uses radians instead of degrees._
To convert degrees to radians, multiply the degree value by `Math.PI / 180`:

| Degrees | Radians           |
| ------- | ----------------- |
| 0°      | 0                 |
| 90°     | `Math.PI / 2`     |
| 180°    | `Math.PI`         |
| 270°    | `Math.PI * 3 / 2` |
| 360°    | `Math.PI * 2`     |

The average of two boundaries is 45 degrees, which is `Math.PI / 4` in radians.

![midpoint of a circle drawing](../resources/images/midpoint.png)[figure source](https://www.geeksforgeeks.org/dsa/mid-point-circle-drawing-algorithm/)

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

## THREE.Group()

A THREE.Group() is a container that allows us to organize multiple 3D objects together. The purpose of using one is to make ["working with groups of objects syntactically clearer"](https://threejs.org/docs/?q=group#Group) and easier to manage.

![parent and child group illustration](../resources/images/three_group.png)[figure source](https://www.shdev.blog/ko/post/threejs-scene-renderer-camera?utm_source=chatgpt.com)

In this case:

- `scene.add(amazighCalendar)` → adds the calendar to the scene
- `amazighCalendar.add(seasonGroup)` → adds a season to the calendar
- `seasonGroup.add(monthMesh)` → adds a month segment to its season

## Local Server

Before running the project into the local servert port (http://localhost:3000/), make sure to do the following:

- Initialize npm: `npm init -y`, this creates a `package.json`
- Install Three.js in the terminal: `npm install three`
- Install Vite (as a development dependency): `npm install -D vite`
- Start the server: `npx vite --port 3000`
- Access project at `http://localhost:3000`

* run `npm audit` to check for any known vulnerabilities.
