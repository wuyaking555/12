import { Plant } from './Plant.js';
import { PLANT_CONFIG, PLANT_TYPES } from '../utils/Constants.js';

export class SnowPea extends Plant {
    constructor(row, col) {
        super(row, col, PLANT_TYPES.SNOWPEA);
        const config = PLANT_CONFIG[PLANT_TYPES.SNOWPEA];
        this.health = config.health;
        this.maxHealth = config.health;
        this.attackInterval = config.attackInterval;
        this.damage = config.damage;
        this.attackTimer = 0;
        this.canAttack = false;
    }

    update(deltaTime) {
        super.update(deltaTime);
        this.attackTimer += deltaTime;
        if (this.attackTimer >= this.attackInterval) {
            this.attackTimer = 0;
            this.canAttack = true;
        }
    }

    shoot() {
        if (this.canAttack) {
            this.canAttack = false;
            return {
                x: this.position.x + 30,
                y: this.position.y,
                damage: this.damage,
                type: 'snowpea'
            };
        }
        return null;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#81d4fa';
        ctx.beginPath();
        ctx.ellipse(this.position.x, this.position.y, 25, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4fc3f7';
        ctx.beginPath();
        ctx.arc(this.position.x + 20, this.position.y - 5, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0288d1';
        ctx.fillRect(this.position.x - 5, this.position.y + 25, 10, 20);
    }
}
