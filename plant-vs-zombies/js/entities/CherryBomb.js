import { Plant } from './Plant.js';
import { PLANT_CONFIG, PLANT_TYPES, ANIMATION } from '../utils/Constants.js';

export class CherryBomb extends Plant {
    constructor(row, col) {
        super(row, col, PLANT_TYPES.CHERRYBOMB);
        const config = PLANT_CONFIG[PLANT_TYPES.CHERRYBOMB];
        this.health = config.health;
        this.maxHealth = config.health;
        this.explosionRadius = config.explosionRadius;
        this.explosionDamage = config.explosionDamage;
        this.isExploding = false;
        this.explosionTimer = 0;
        this.hasExploded = false;
    }

    update(deltaTime) {
        super.update(deltaTime);
        if (this.isExploding) {
            this.explosionTimer += deltaTime;
            if (this.explosionTimer >= ANIMATION.EXPLOSION_DURATION) {
                this.isDead = true;
                return this.getExplosionInfo();
            }
        }
        return null;
    }

    explode() {
        if (!this.hasExploded) {
            this.isExploding = true;
            this.hasExploded = true;
        }
    }

    getExplosionInfo() {
        return {
            row: this.row,
            col: this.col,
            radius: this.explosionRadius,
            damage: this.explosionDamage
        };
    }

    drawImage(ctx) {
        if (this.isExploding) {
            const progress = this.explosionTimer / ANIMATION.EXPLOSION_DURATION;
            const radius = 20 + progress * 80;

            ctx.fillStyle = `rgba(255, 87, 34, ${1 - progress})`;
            ctx.beginPath();
            ctx.arc(this.position.x, this.position.y, radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(255, 193, 7, ${1 - progress})`;
            ctx.beginPath();
            ctx.arc(this.position.x, this.position.y, radius * 0.6, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = '#c62828';
            ctx.beginPath();
            ctx.arc(this.position.x, this.position.y, 28, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#4caf50';
            ctx.fillRect(this.position.x - 4, this.position.y - 35, 8, 12);

            ctx.fillStyle = '#2e7d32';
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.ellipse(
                    this.position.x - 15 + i * 15,
                    this.position.y - 30,
                    6, 10,
                    Math.PI / 6 * (i - 1),
                    0, Math.PI * 2
                );
                ctx.fill();
            }
        }
    }
}
