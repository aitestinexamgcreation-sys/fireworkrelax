/**
 * Simulation class managing the galaxy simulation
 */
class Simulation {
    /**
     * Create a new simulation
     * @param {HTMLCanvasElement} canvas - The canvas element
     */
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.blackHole = null;
        this.isRunning = false;
        this.gravityEnabled = true;
        this.lastTime = Date.now();
        
        // Input state
        this.mouseDown = false;
        this.mouseX = 0;
        this.mouseY = 0;
        this.lastMouseX = 0;
        this.lastMouseY = 0;

        this.resize();
        this.initializeBlackHole();
        this.setupEventListeners();
    }

    /**
     * Initialize the central black hole
     */
    initializeBlackHole() {
        this.blackHole = new BlackHole(
            this.canvas.width / 2,
            this.canvas.height / 2,
            5000
        );
    }

    /**
     * Resize canvas to fit window
     */
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        if (this.blackHole) {
            this.blackHole.setPosition(
                this.canvas.width / 2,
                this.canvas.height / 2
            );
        }
    }

    /**
     * Setup mouse and touch event listeners
     */
    setupEventListeners() {
        // Mouse events
        this.canvas.addEventListener('mousedown', (e) => this.handlePointerDown(e.clientX, e.clientY));
        this.canvas.addEventListener('mousemove', (e) => this.handlePointerMove(e.clientX, e.clientY));
        this.canvas.addEventListener('mouseup', () => this.handlePointerUp());
        this.canvas.addEventListener('mouseleave', () => this.handlePointerUp());

        // Touch events
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            this.handlePointerDown(touch.clientX, touch.clientY);
        }, { passive: false });

        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            this.handlePointerMove(touch.clientX, touch.clientY);
        }, { passive: false });

        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.handlePointerUp();
        }, { passive: false });

        // Window resize
        window.addEventListener('resize', () => this.resize());
    }

    /**
     * Handle pointer down event (mouse or touch)
     */
    handlePointerDown(x, y) {
        this.mouseDown = true;
        this.mouseX = x;
        this.mouseY = y;
        this.lastMouseX = x;
        this.lastMouseY = y;
    }

    /**
     * Handle pointer move event (mouse or touch)
     */
    handlePointerMove(x, y) {
        this.lastMouseX = this.mouseX;
        this.lastMouseY = this.mouseY;
        this.mouseX = x;
        this.mouseY = y;

        // Add particles while dragging
        if (this.mouseDown && Math.random() < 0.3) {
            const vx = (this.mouseX - this.lastMouseX) * 0.5;
            const vy = (this.mouseY - this.lastMouseY) * 0.5;
            this.addParticle(this.mouseX, this.mouseY, vx, vy);
        }
    }

    /**
     * Handle pointer up event (mouse or touch)
     */
    handlePointerUp() {
        if (this.mouseDown) {
            // Create burst of particles on release
            const vx = (this.mouseX - this.lastMouseX) * 0.5;
            const vy = (this.mouseY - this.lastMouseY) * 0.5;
            this.createParticleBurst(this.mouseX, this.mouseY, vx, vy, 10);
        }
        this.mouseDown = false;
    }

    /**
     * Add a single particle
     */
    addParticle(x, y, vx = 0, vy = 0) {
        const particle = new Particle(x, y, vx, vy);
        this.particles.push(particle);
        return particle;
    }

    /**
     * Create a burst of particles
     */
    createParticleBurst(x, y, baseVx = 0, baseVy = 0, count = 20) {
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 / count) * i;
            const speed = Math.random() * 3 + 2;
            const vx = Math.cos(angle) * speed + baseVx;
            const vy = Math.sin(angle) * speed + baseVy;
            this.addParticle(x, y, vx, vy);
        }
    }

    /**
     * Add random particles around the canvas
     */
    addRandomParticles(count = 50) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * Math.min(this.canvas.width, this.canvas.height) * 0.4;
            const x = this.canvas.width / 2 + Math.cos(angle) * distance;
            const y = this.canvas.height / 2 + Math.sin(angle) * distance;
            
            // Give initial orbital velocity
            const orbitAngle = angle + Math.PI / 2;
            const orbitSpeed = Math.random() * 2 + 1;
            const vx = Math.cos(orbitAngle) * orbitSpeed;
            const vy = Math.sin(orbitAngle) * orbitSpeed;
            
            this.addParticle(x, y, vx, vy);
        }
    }

    /**
     * Clear all particles
     */
    clearParticles() {
        this.particles = [];
    }

    /**
     * Toggle gravity on/off
     */
    toggleGravity() {
        this.gravityEnabled = !this.gravityEnabled;
        return this.gravityEnabled;
    }

    /**
     * Update simulation physics
     */
    update() {
        const currentTime = Date.now();
        const dt = Math.min((currentTime - this.lastTime) / 16, 2); // Cap dt to prevent large jumps
        this.lastTime = currentTime;

        // Update black hole
        this.blackHole.update(dt);

        // Update particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];

            // Apply gravity from black hole
            if (this.gravityEnabled) {
                const { fx, fy } = this.blackHole.calculateGravity(particle);
                particle.applyForce(fx, fy);
            }

            // Update particle
            particle.update(dt);

            // Remove dead or absorbed particles
            if (!particle.alive || 
                this.blackHole.shouldAbsorb(particle) ||
                particle.isOutOfBounds(this.canvas.width, this.canvas.height)) {
                this.particles.splice(i, 1);
            }
        }
    }

    /**
     * Render the simulation
     */
    render() {
        // Clear with fade effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw starfield background effect
        if (this.particles.length < 100 && Math.random() < 0.1) {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.3})`;
            this.ctx.fillRect(
                Math.random() * this.canvas.width,
                Math.random() * this.canvas.height,
                1, 1
            );
        }

        // Draw particles
        for (const particle of this.particles) {
            particle.draw(this.ctx);
        }

        // Draw black hole
        this.blackHole.draw(this.ctx);

        // Draw pointer indicator when interacting
        if (this.mouseDown) {
            this.ctx.beginPath();
            this.ctx.arc(this.mouseX, this.mouseY, 10, 0, Math.PI * 2);
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        }
    }

    /**
     * Main animation loop
     */
    animate() {
        if (!this.isRunning) return;

        this.update();
        this.render();

        requestAnimationFrame(() => this.animate());
    }

    /**
     * Start the simulation
     */
    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = Date.now();
        this.animate();
    }

    /**
     * Stop the simulation
     */
    stop() {
        this.isRunning = false;
    }

    /**
     * Get particle count
     */
    getParticleCount() {
        return this.particles.length;
    }
}
