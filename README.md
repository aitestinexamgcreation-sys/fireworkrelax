# Interactive Galaxy Simulation

An interactive web-based galaxy simulation featuring a central black hole with physics-based particle dynamics. The simulation is fully responsive and supports both mouse and touchscreen interactions.

## Features

- **Central Black Hole**: A visually stunning black hole at the center with gravitational pull
- **Physics-Based Particles**: Hundreds of particles with realistic physics simulation
- **Interactive Controls**: 
  - Click/tap to add particles
  - Drag to create particle streams
  - Button controls for bulk operations
- **Responsive Design**: Adapts seamlessly to different screen sizes and devices
- **Touch-Optimized**: Full support for touchscreen devices including tablets and smartphones
- **Visual Effects**:
  - Particle trails
  - Gravitational lensing effects
  - Accretion disk animation
  - Color variations and glowing effects

## Getting Started

Simply open `index.html` in a modern web browser to run the simulation.

### Browser Requirements

- Modern web browser with HTML5 Canvas support
- JavaScript enabled
- Recommended: Chrome, Firefox, Safari, or Edge (latest versions)

## How to Use

### Mouse Controls
- **Click**: Add a burst of particles at the cursor position
- **Drag**: Create a stream of particles following the mouse movement
- **Release**: Create a final burst of particles

### Touch Controls
- **Tap**: Add a burst of particles at the touch position
- **Drag**: Create a stream of particles following the touch movement
- **Release**: Create a final burst of particles

### Buttons
- **Add Particles**: Adds 50 random particles orbiting the black hole
- **Clear All**: Removes all particles from the simulation
- **Toggle Gravity**: Enable or disable the black hole's gravitational pull

## Technical Details

### Architecture

The simulation is built with vanilla JavaScript and consists of four main components:

1. **Particle Class** (`particle.js`): Manages individual particle physics and rendering
2. **BlackHole Class** (`blackhole.js`): Handles the central black hole and gravitational calculations
3. **Simulation Class** (`simulation.js`): Orchestrates the entire simulation, physics updates, and rendering
4. **Main Application** (`main.js`): Initializes the simulation and handles UI interactions

### Physics Simulation

- Gravitational force calculation using inverse square law
- Velocity damping for realistic particle behavior
- Particle lifecycle management (birth, aging, death)
- Collision detection with black hole event horizon
- Velocity limiting to prevent extreme speeds

### Performance Optimizations

- Efficient rendering with fade trails
- Particle count management (automatic cleanup)
- Boundary checking to remove off-screen particles
- Delta time-based updates for consistent physics

## Customization

You can customize various parameters in the code:

- Black hole mass: Adjust in `simulation.js` (constructor)
- Particle count: Modify in button event handlers in `main.js`
- Visual effects: Tweak colors and sizes in `particle.js` and `blackhole.js`
- Physics constants: Adjust gravity constant in `blackhole.js`

## Browser Compatibility

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is provided as-is for educational and demonstration purposes.
