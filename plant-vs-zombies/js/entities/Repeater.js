import { Plant } from './Plant.js';
import { PLANT_CONFIG, PLANT_TYPES } from '../utils/Constants.js';

export class Repeater extends Plant {
    constructor(row, col) {
        super(row, col, PLANT_TYPES.REPEATER);
        const config = PLANT_CONFIG[PLANT_TYPES.REPEATER];
        this.health = config.health;
        this.maxHealth = config.health;
        this.attackInterval = config.attackInterval;
        this.damage = config.damage;
        this.attackTimer = 0;
        this.canAttack = false;
        this.shootCount = 0;
    }

    update(deltaTime) {
        super.update(deltaTime);
        this.attackTimer += deltaTime;
        if (this.attackTimer >= this.attackInterval) {
            this.attackTimer = 0;
            this.canAttack = true;
            this.shootCount = 2;
        }
    }

    shoot() {
        if (this.canAttack && this.shootCount > 0) {
            this.shootCount--;
            if (this.shootCount === 0) {
                this.canAttack = false;
            }
            return {
                x: this.position.x + 30,
                y: this.position.y,
                damage: this.damage,
                type: 'pea'
            };
        }
        return null;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#66bb6a';
        ctx.beginPath();
        ctx.ellipse(this.position.x - 12, this.position.y, 20, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(this.position.x + 12, this.position.y, 20, 28, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#388e3c';
        ctx.beginPath();
        ctx.arc(this.position.x - 8, this.position.y - 8, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.position.x + 28, this.position.y - 8, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1b5e20';
        ctx.fillRect(this.position.x - 8, this.position.y + 22, 8, 18);
        ctx.fillRect(this.position.x + 8, this.position.y + 22, 8, 18);
    }
}
