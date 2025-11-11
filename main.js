/**
 * Main application entry point
 */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Get canvas element
    const canvas = document.getElementById('galaxyCanvas');
    
    // Create simulation
    const simulation = new Simulation(canvas);
    
    // Get UI elements
    const addParticlesBtn = document.getElementById('addParticles');
    const clearParticlesBtn = document.getElementById('clearParticles');
    const toggleGravityBtn = document.getElementById('toggleGravity');
    const particleCountElement = document.getElementById('particleCount');

    // Update particle count display
    function updateParticleCount() {
        particleCountElement.textContent = simulation.getParticleCount();
    }

    // Set up button event listeners
    addParticlesBtn.addEventListener('click', () => {
        simulation.addRandomParticles(50);
        updateParticleCount();
    });

    addParticlesBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        simulation.addRandomParticles(50);
        updateParticleCount();
    });

    clearParticlesBtn.addEventListener('click', () => {
        simulation.clearParticles();
        updateParticleCount();
    });

    clearParticlesBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        simulation.clearParticles();
        updateParticleCount();
    });

    toggleGravityBtn.addEventListener('click', () => {
        const enabled = simulation.toggleGravity();
        toggleGravityBtn.textContent = enabled ? 'Disable Gravity' : 'Enable Gravity';
        toggleGravityBtn.style.background = enabled 
            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    });

    toggleGravityBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const enabled = simulation.toggleGravity();
        toggleGravityBtn.textContent = enabled ? 'Disable Gravity' : 'Enable Gravity';
        toggleGravityBtn.style.background = enabled 
            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    });

    // Update particle count periodically
    setInterval(() => {
        updateParticleCount();
    }, 100);

    // Add some initial particles for demonstration
    simulation.addRandomParticles(30);
    updateParticleCount();

    // Start the simulation
    simulation.start();

    // Log startup message
    console.log('Galaxy Simulation started successfully!');
    console.log('- Click or touch to add particles');
    console.log('- Drag to create particle streams');
    console.log('- Use buttons to control the simulation');
});
