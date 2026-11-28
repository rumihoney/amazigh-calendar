# Amazigh Calendar — Progress Summary

## Wins

- Started building an interactive 3D representation of the Amazigh agricultural calendar using HTML, CSS, JavaScript and [Three.js](https://threejs.org/).
- Organized the project into five main systems: the 3D environment, calendar geometry, calendar labels, interactions, and animation.
- Created a Three.js scene with a perspective camera, ambient lighting, directional lighting, and a WebGL renderer.
- Learned how the X, Y, and Z axes work in 3D space and how the camera's field of view, aspect ratio, and clipping distances affect the scene.
- Used `THREE.Group()` to organize the calendar into parent and child objects, allowing the main calendar to contain seasons and each season to contain its month segments.
- Worked with geometries, materials, and meshes to build the physical components of the calendar.
- Used trigonometry (`Math.sin()` and `Math.cos()`) to calculate positions around the circular calendar and place labels at the correct angles and distances.
- Learned how radians work in Three.js and how to convert degrees into radians using `Math.PI / 180`.
- Used two rendering systems: `WebGLRenderer` for the 3D calendar and `CSS2DRenderer` for positioning regular HTML labels over the 3D scene.
- Added mouse controls to allow users to interact with the 3D calendar by dragging or zooming.
- Used clickable calendar labels and popup descriptions to provide additional information about the seasons and months.
- Added floating animation using `THREE.Timer()` and `renderer.setAnimationLoop()`.
- Used browser resizing so the camera and renderers can adjust to changes in the window dimensions.
- Added functional navigation pages (they only contain lorem ipsum text for now)
- Set up a local development environment using npm, Three.js, and Vite.

## Difficulties

- **Learning Three.js:** Understanding how scenes, cameras, renderers, lighting, geometry, and materials work together was challenging because 3D graphics require a different way of thinking compared to regular HTML and CSS. This was very new to me.
- **3D positioning:** Understanding the X, Y, and Z axes and how Three.js positions objects in three-dimensional. Visuals helped me the most (can be found in resources section).
- **Trigonometry:** Calculating the positions of labels around a circle was one of the more challenging parts. I had to understand how sine, cosine, radius, and radians work together to determine the X and Z coordinates. Thankfully the internet has a lot of resources for math.
- **Coordinate system:** Understanding why the Z coordinate uses negative sine (`-radius * Math.sin(angle)`) to position labels correctly in the calendar's circular layout required additional practice.
- **Multiple renderers:** I initially had to understand why one renderer wasn't enough. The project uses WebGLRenderer for 3D objects and CSS2DRenderer for regular HTML text.
- **Object organization:** Learning how `THREE.Group()` works and how parent and child objects relate to one another.
- **Animation:** Understanding how the animation loop works, how `THREE.Timer()` tracks elapsed time, and why the timer needs to be updated each frame.
- **Interactions:** Connecting clickable HTML labels to popup descriptions while keeping the 3D scene interactive required combining JavaScript and Three.js, reading through Three.js's documentation helped me the most in that aspect.
- **CSS and layout:** Getting the navigation bar, footer, popups, and informational pages to look consistent alongside the 3D calendar. I couldn't get the footer to show as the scene took the main frame, I had to force a fixed position of the footer to get it to show and move the calendar's position.
- **Research and multilingual accessibility:** Finding accessible information about the Amazigh calendar and representing its cultural and linguistic diversity accurately is an ongoing challenge.

## Future Improvements / Ideas

- Expand the multilingual content to include more Amazigh language varieties.
- Add French and English translations throughout the website.
- Complete the About, History, Seasons, and Sources pages with researched content.
- Add more detailed popup descriptions for the seasons and months.
- Improve the visual design and responsiveness across different screen sizes.
- Refine the calendar's 3D geometry, lighting, materials, and animations.
- Improve the navigation and popup experience.
- Add more information about the agricultural significance of the calendar's months and seasons.
- Research and document the historical relationship between the Amazigh calendar and the Julian calendar.
- Continue testing the project and improving its accessibility and usability.
