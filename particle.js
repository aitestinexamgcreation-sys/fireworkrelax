/**
 * Particle class representing individual particles in the galaxy simulation
 */
class Particle {
    /**
     * Create a new particle
     * @param {number} x - Initial x position
     * @param {number} y - Initial y position
     * @param {number} vx - Initial x velocity
     * @param {number} vy - Initial y velocity
     */
    constructor(x, y, vx = 0, vy = 0) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.mass = Math.random() * 2 + 1;
        this.radius = Math.sqrt(this.mass) * 2;
        this.alive = true;
        this.age = 0;
        this.maxAge = Math.random() * 500 + 300;
        
        // Color variations for visual interest
        this.hue = Math.random() * 360;
        this.brightness = Math.random() * 30 + 70;
        this.trail = [];
        this.maxTrailLength = 15;
    }

    /**
     * Apply a force to the particle
     * @param {number} fx - Force in x direction
     * @param {number} fy - Force in y direction
     */
    applyForce(fx, fy) {
        this.vx += fx / this.mass;
        this.vy += fy / this.mass;
    }

    /**
     * Update particle position and physics
     * @param {number} dt - Delta time
     */
    update(dt = 1) {
        // Update velocity with damping
        const damping = 0.999;
        this.vx *= damping;
        this.vy *= damping;

        // Store trail position
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.maxTrailLength) {
            this.trail.shift();
        }

        // Update position
        this.x += this.vx * dt;
        this.y += this.vy * dt;

        // Update age
        this.age += dt;
        if (this.age > this.maxAge) {
            this.alive = false;
        }

        // Limit velocity to prevent extreme speeds
        const maxSpeed = 15;
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > maxSpeed) {
            this.vx = (this.vx / speed) * maxSpeed;
            this.vy = (this.vy / speed) * maxSpeed;
        }
    }

    /**
     * Render the particle on canvas
     * @param {CanvasRenderingContext2D} ctx - Canvas context
     */
    draw(ctx) {
        // Draw trail
        if (this.trail.length > 1) {
            ctx.beginPath();
            ctx.moveTo(this.trail[0].x, this.trail[0].y);
            
            for (let i = 1; i < this.trail.length; i++) {
                const alpha = i / this.trail.length * 0.3;
                ctx.strokeStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${alpha})`;
                ctx.lineWidth = this.radius * 0.5;
                ctx.lineTo(this.trail[i].x, this.trail[i].y);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(this.trail[i].x, this.trail[i].y);
            }
        }

        // Draw particle
        const lifeRatio = 1 - (this.age / this.maxAge);
        const alpha = Math.min(1, lifeRatio + 0.3);
        
        // Outer glow
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 3);
        gradient.addColorStop(0, `hsla(${this.hue}, 100%, ${this.brightness}%, ${alpha * 0.8})`);
        gradient.addColorStop(0.3, `hsla(${this.hue}, 100%, ${this.brightness}%, ${alpha * 0.4})`);
        gradient.addColorStop(1, `hsla(${this.hue}, 100%, ${this.brightness}%, 0)`);
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${alpha})`;
        ctx.fill();
    }

    /**
     * Check if particle is within canvas bounds
     * @param {number} width - Canvas width
     * @param {number} height - Canvas height
     * @returns {boolean}
     */
    isOutOfBounds(width, height) {
        const margin = 100;
        return this.x < -margin || this.x > width + margin || 
               this.y < -margin || this.y > height + margin;
    }
}
