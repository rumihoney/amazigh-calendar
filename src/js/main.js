import * as THREE from "three"; // import everything (*) from three library, name collection 'THREE'
import { OrbitControls } from "three/addons/controls/OrbitControls.js"; // for interaction with scene & mouse
import { calendar } from "../data/calendarData.js"; // import & access calendarData.js script

import {
  CSS2DRenderer, // display HTML elements over the 3D world
  CSS2DObject, // position individual HTML elements inside the scene
} from "three/addons/renderers/CSS2DRenderer.js"; // import tools for displaying HTML labels in the scene

const container = document.getElementById("scene"); // HTML container
const scene = new THREE.Scene(); // scene
scene.background = new THREE.Color("#151515"); // background color

// camera
const camera = new THREE.PerspectiveCamera(
  45, // field of view
  window.innerWidth / window.innerHeight, // aspect ratio
  0.1,
  1000,
);

// camera location in the scene (x, y, z)
camera.position.set(8, 7, 8);

// 3D renderer variable: display calendar
const renderer = new THREE.WebGLRenderer({ antialias: true }); // antialias: true -> smoother edges
// set renderer's dimensions to match browser window
renderer.setSize(window.innerWidth, window.innerHeight);
// add renderer canvas to HTML element
container.appendChild(renderer.domElement);

// label renderer: displays the HTML text and icons
const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(window.innerWidth, window.innerHeight);

// position labels over the 3D scene
// modifying CSS properties directly in js
labelRenderer.domElement.style.position = "absolute";
labelRenderer.domElement.style.top = "0";
labelRenderer.domElement.style.left = "0";
labelRenderer.domElement.style.pointerEvents = "none"; // prevent label layer to intercept mouse interaction

container.appendChild(labelRenderer.domElement);

// mouse controls
// // OrbitControls -> allows users to rotate their view around calendar by dragging mouse
const mouseControls = new OrbitControls(camera, renderer.domElement);

mouseControls.enableDamping = true; // enable smooth camera movement
mouseControls.enablePan = false; // disable moving camera sideways with right mouse button

// Lighting
// general light
const ambientLight = new THREE.AmbientLight(0xffffff, 2); // 0xffffff -> white light /  2 -> intensity
scene.add(ambientLight);
// alternative -> scene.add(new THREE.AmbientLight(0xffffff, 2));

// directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5, 10, 5);
scene.add(directionalLight);

// create main calendar group (parent)
const amazighCalendar = new THREE.Group();
scene.add(amazighCalendar); // add calendar group to the scene

// calendar popup elements
const popup = document.getElementById("calendar-popup");
const popupTitle = document.getElementById("popup-title");
const popupDescription = document.getElementById("popup-description");
const closeButtons = document.querySelectorAll(".close-popup");

// mouseControls.enabled = false; // pause camera while startPopup is open

// close popup containing the clicked button
closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".popup").style.display = "none"; // hide the popup containing the clicked button
    // popup.style.display = "none"; // hide the popup
    mouseControls.enabled = true; // re-enable camera movement after popup closes
  });
});

// function to open calendar popup (seasons/months)
function showPopup(title, description) {
  popupTitle.textContent = title; // change popup title
  popupDescription.textContent = description; // change popup description
  popup.style.display = "block"; // show popup
  mouseControls.enabled = false; // pause camera movement while popup is open
}

// function to create a circular segment
function createSegment(
  innerRadius,
  outerRadius,
  startAngle,
  endAngle,
  color,
  height,
) {
  const shape = new THREE.Shape(); // create empty 2D shape (blank piece of paper for outline)

  // position the starting point: draw outer edge of the segment
  // moveTo() moves the positions to a coordinate
  shape.moveTo(
    outerRadius * Math.cos(startAngle), // x coordinate
    outerRadius * Math.sin(startAngle), // y coordinate
  );

  // draw outer edge
  shape.absarc(0, 0, outerRadius, startAngle, endAngle, false);

  // connect outer edge to inner edge
  // lineTo() draws a straight line from current coodinate points (point to point)
  shape.lineTo(
    innerRadius * Math.cos(endAngle),
    innerRadius * Math.sin(endAngle),
  );

  // draw inner edge
  // absarc() draws an arc (part of a circle) from the current position to the specified angle
  // it uses absolute coordinates for its centre
  shape.absarc(0, 0, innerRadius, endAngle, startAngle, true);

  // connect start and end points (close the shape)
  shape.closePath();

  // turn 2D shape into 3D geometry
  // declare variable 'geometry'
  // and call a *constructor function to create a new instance of THREE.ExtrudeGeometry
  // ExtrudeGeometry() takes a 2D shape and extrudes it into 3D geometry -> gives it depth
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: height, // segment thickness
    bevelEnabled: false, // sharp edges
  });

  // rotate shape to lie horizontally
  // default orientation is vertical (z-axis)
  // rotateX() rotates the geometry around the x-axis
  // (Math.PI / 2 radians) -> -90 degrees
  geometry.rotateX(-Math.PI / 2);

  // create material for the segment (appearance)
  const material = new THREE.MeshStandardMaterial({
    color: color,
    roughness: 0.6,
    metalness: 0.1,
  });

  return new THREE.Mesh(geometry, material); // combine geometry and material
}

// function to create text labels
function createLabel(text, radius, angle, height, description) {
  const labelElement = document.createElement("div");

  // setting the text and class
  labelElement.textContent = text;
  labelElement.className = "calendar-label"; // assign CSS class

  // open description popup when clicked (only if description exists)
  if (description) {
    labelElement.addEventListener("click", () => {
      showPopup(text, description);
    });
  }

  // connect HTML element to Three.js
  const label = new CSS2DObject(labelElement);

  // position label around the circular calendar
  label.position.set(
    radius * Math.cos(angle), // x coordinate (horizontal)
    height, // y coordinate (vertical)
    -radius * Math.sin(angle), // z coordinate (depth)
  );

  return label;
}

// generate seasons and months
// divide circle equally between seasons
// Math.PI * 2 = 360 degrees in radians -> full circle
const seasonAngle = (Math.PI * 2) / calendar.seasons.length;

calendar.seasons.forEach((season, seasonIndex) => {
  const seasonGroup = new THREE.Group(); // create group for each season

  // calculate season's starting and ending angles
  // startAngle -> start at top of circle (-90 degrees)
  // + (seasonIndex * seasonAngle) -> move clockwise for each season
  // index 0 * seasonAngle = 0 + -90 = -90
  // endAngle -> startAngle + seasonAngle -> full segment for the season
  const startAngle = -Math.PI / 2 + seasonIndex * seasonAngle;
  const endAngle = startAngle + seasonAngle;

  // create primary season segment (refer to createSegment() function)
  seasonGroup.add(
    createSegment(
      3.2, // inner radius
      5, // outer radius
      startAngle + 0.01, // start angle position (where segment begins)
      endAngle - 0.01, // end angle position (where segment ends)
      season.color, // season color
      0.4, // height
    ),
  );

  // create season label
  const seasonLabel = createLabel(
    season.name,
    4.1, // between inner and outer radius (3.2 + 5) / 2 = 4.1
    (startAngle + endAngle) / 2,
    0.4,
    season.description,
  );

  seasonGroup.add(seasonLabel);

  // divide season into its months
  // this is the space between each month segment within the season
  // 90 degrees / 3 months = 30 degrees per month
  const monthAngle = seasonAngle / season.months.length;

  season.months.forEach((month, monthIndex) => {
    // calculate month's starting and ending angles
    const monthStart = startAngle + monthIndex * monthAngle;
    const monthEnd = monthStart + monthAngle;

    // create month segment
    const monthMesh = createSegment(
      0.9,
      3,
      monthStart + 0.01,
      monthEnd - 0.01,
      season.color,
      0.3,
    );

    monthMesh.position.y = 0.35; // raise month layer

    seasonGroup.add(monthMesh); // add month to season group

    // create month label
    const monthLabel = createLabel(
      month.name,
      2,
      (monthStart + monthEnd) / 2,
      0.75,
      month.description,
    );

    seasonGroup.add(monthLabel);
  });

  amazighCalendar.add(seasonGroup); // add season group to calendar
});

// central sun icon
const icon = createLabel(
  "☀",
  0,
  0,
  0.65,
  'ⵜⴰⴼⵓⴽⵜ (Tafukt) is the Amazigh word for "sun" and, refers to the solar goddess in Amazigh mythology.',
);
icon.element.style.fontSize = "40px";
amazighCalendar.add(icon);

// calendar floating animation
const calendarTimer = new THREE.Timer();

function animate() {
  calendarTimer.update(); // update timer every frame

  amazighCalendar.position.y =
    Math.sin(calendarTimer.getElapsed()) * 0.08 + 0.5;

  mouseControls.update(); // update mouse controls
  renderer.render(scene, camera); // render 3D scene
  labelRenderer.render(scene, camera); // render HTML labels
}

// start animation loop
renderer.setAnimationLoop(animate);

// make scene responsive to browser resizing
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight; // update camera proportions
  camera.updateProjectionMatrix(); // update camera settings

  renderer.setSize(window.innerWidth, window.innerHeight); // resize 3D renderer
  labelRenderer.setSize(window.innerWidth, window.innerHeight); // resize label renderer
});
