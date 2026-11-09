import * as THREE from "three"; // import everything (*) from three and name collection THREE
import { OrbitControls } from "three/addons/controls/OrbitControls.js"; // import orbitcontrols for interaction with scene
import { calendar } from "./calendarData.js"; // import calendarData js script

// create scene
const scene = new THREE.Scene();

// create camera
const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

// camera location in the scene (x, y, z) positions and depth
camera.position.set(8, 7, 8);

// renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

document.getElementById("scene").appendChild(renderer.domElement);

// mouse controls
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.enablePan = false;

// lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 2);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5, 10, 5);
scene.add(directionalLight);

// creating the calendar group
const wheel = new THREE.Group();
scene.add(wheel);

// function to create a circular segment
function createSegment(
  innerRadius,
  outerRadius,
  startAngle,
  endAngle,
  color,
  height,
) {
  const shape = new THREE.Shape();

  shape.moveTo(
    outerRadius * Math.cos(startAngle),
    outerRadius * Math.sin(startAngle),
  );

  shape.absarc(0, 0, outerRadius, startAngle, endAngle, false);

  shape.lineTo(
    innerRadius * Math.cos(endAngle),
    innerRadius * Math.sin(endAngle),
  );

  shape.absarc(0, 0, innerRadius, endAngle, startAngle, true);

  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    curveSegments: 24,
  });

  geometry.rotateX(-Math.PI / 2);

  const material = new THREE.MeshStandardMaterial({
    color: color,
    roughness: 0.6,
    metalness: 0.1,
  });

  return new THREE.Mesh(geometry, material);
}

// generating the seasons and months
const seasonAngle = (Math.PI * 2) / calendar.seasons.length;

calendar.seasons.forEach((season, seasonIndex) => {
  const seasonGroup = new THREE.Group();

  const startAngle = -Math.PI / 2 + seasonIndex * seasonAngle;
  const endAngle = startAngle + seasonAngle;

  // creating the primary season segment
  const seasonMesh = createSegment(
    3.2,
    5,
    startAngle + 0.01,
    endAngle - 0.01,
    season.color,
    0.3,
  );

  seasonMesh.position.y = 0;

  seasonGroup.add(seasonMesh);

  // dividing the season into three months
  const monthAngle = seasonAngle / season.months.length;

  season.months.forEach((month, monthIndex) => {
    const monthStart = startAngle + monthIndex * monthAngle;
    const monthEnd = monthStart + monthAngle;

    const monthMesh = createSegment(
      0.9,
      3,
      monthStart + 0.01,
      monthEnd - 0.01,
      season.color,
      0.3,
    );

    // raise the month layer
    monthMesh.position.y = 0.35;

    // store the month name for future interactions
    monthMesh.userData.name = month;

    seasonGroup.add(monthMesh);
  });

  wheel.add(seasonGroup);
});

// central circular hub
const hubGeometry = new THREE.CylinderGeometry(0.85, 0.85, 0.5, 64);

const hubMaterial = new THREE.MeshStandardMaterial({
  color: 0x888888,
});

const hub = new THREE.Mesh(hubGeometry, hubMaterial);

hub.position.y = 0.3;

wheel.add(hub);

// calendar animation
const clock = new THREE.Clock();

function animate() {
  const elapsed = clock.getElapsedTime();

  wheel.position.y = Math.sin(elapsed) * 0.08;

  controls.update();

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// making the scene responsive
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});
