/**
 * BlackHole class representing the central gravitational force
 */
class BlackHole {
    /**
     * Create a new black hole
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {number} mass - Mass affecting gravitational pull
     */
    constructor(x, y, mass = 5000) {
        this.x = x;
        this.y = y;
        this.mass = mass;
        this.radius = 30;
        this.eventHorizon = this.radius * 2;
        this.accretionDisk = this.radius * 4;
        this.rotationAngle = 0;
        this.pulsePhase = 0;
    }

    /**
     * Update black hole position
     * @param {number} x - New x position
     * @param {number} y - New y position
     */
    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }

    /**
     * Calculate gravitational force on a particle
     * @param {Particle} particle - The particle to calculate force for
     * @returns {Object} Force vector {fx, fy}
     */
    calculateGravity(particle) {
        const dx = this.x - particle.x;
        const dy = this.y - particle.y;
        const distanceSquared = dx * dx + dy * dy;
        const distance = Math.sqrt(distanceSquared);

        // Prevent division by zero and extreme forces
        if (distance < 1) return { fx: 0, fy: 0 };

        // Gravitational constant and force calculation
        const G = 0.5;
        const force = (G * this.mass * particle.mass) / distanceSquared;

        // Normalize direction and apply force
        const fx = (dx / distance) * force;
        const fy = (dy / distance) * force;

        return { fx, fy };
    }

    /**
     * Check if particle should be absorbed by black hole
     * @param {Particle} particle - The particle to check
     * @returns {boolean}
     */
    shouldAbsorb(particle) {
        const dx = this.x - particle.x;
        const dy = this.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < this.eventHorizon;
    }

    /**
     * Update black hole animation
     * @param {number} dt - Delta time
     */
    update(dt = 1) {
        this.rotationAngle += 0.01 * dt;
        this.pulsePhase += 0.05 * dt;
        
        if (this.rotationAngle > Math.PI * 2) {
            this.rotationAngle -= Math.PI * 2;
        }
        if (this.pulsePhase > Math.PI * 2) {
            this.pulsePhase -= Math.PI * 2;
        }
    }

    /**
     * Render the black hole on canvas
     * @param {CanvasRenderingContext2D} ctx - Canvas context
     */
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);

        // Draw accretion disk with rotation
        const diskGradient = ctx.createRadialGradient(0, 0, this.radius, 0, 0, this.accretionDisk);
        diskGradient.addColorStop(0, 'rgba(255, 100, 0, 0)');
        diskGradient.addColorStop(0.3, 'rgba(255, 150, 0, 0.3)');
        diskGradient.addColorStop(0.7, 'rgba(255, 50, 0, 0.2)');
        diskGradient.addColorStop(1, 'rgba(255, 0, 0, 0)');

        ctx.rotate(this.rotationAngle);
        
        // Draw disk segments for rotation effect
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 / 8) * i;
            ctx.beginPath();
            ctx.arc(0, 0, this.accretionDisk, angle, angle + Math.PI / 8);
            ctx.lineWidth = 20;
            ctx.strokeStyle = diskGradient;
            ctx.stroke();
        }

        ctx.rotate(-this.rotationAngle);

        // Draw gravitational lensing effect
        const pulse = Math.sin(this.pulsePhase) * 0.2 + 1;
        const lensingGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.eventHorizon * pulse);
        lensingGradient.addColorStop(0, 'rgba(150, 0, 255, 0.3)');
        lensingGradient.addColorStop(0.5, 'rgba(100, 0, 200, 0.2)');
        lensingGradient.addColorStop(1, 'rgba(50, 0, 150, 0)');

        ctx.beginPath();
        ctx.arc(0, 0, this.eventHorizon * pulse, 0, Math.PI * 2);
        ctx.fillStyle = lensingGradient;
        ctx.fill();

        // Draw event horizon
        const horizonGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.eventHorizon);
        horizonGradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
        horizonGradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.9)');
        horizonGradient.addColorStop(1, 'rgba(50, 0, 100, 0.5)');

        ctx.beginPath();
        ctx.arc(0, 0, this.eventHorizon, 0, Math.PI * 2);
        ctx.fillStyle = horizonGradient;
        ctx.fill();

        // Draw black hole core
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#000';
        ctx.fill();

        // Draw core rim with glow
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(150, 0, 255, ${0.7 + Math.sin(this.pulsePhase) * 0.3})`;
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();
    }
}
