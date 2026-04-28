import { Plant } from './Plant.js';
import { PLANT_CONFIG, PLANT_TYPES } from '../utils/Constants.js';

export class Sunflower extends Plant {
    constructor(row, col) {
        super(row, col, PLANT_TYPES.SUNFLOWER);
        const config = PLANT_CONFIG[PLANT_TYPES.SUNFLOWER];
        this.health = config.health;
        this.maxHealth = config.health;
        this.sunProductionInterval = config.sunProductionInterval;
        this.sunProductionAmount = config.sunProductionAmount;
        this.sunTimer = 0;
        this.sunProduced = false;
    }

    update(deltaTime) {
        super.update(deltaTime);
        this.sunTimer += deltaTime;
        if (this.sunTimer >= this.sunProductionInterval) {
            this.sunTimer = 0;
            this.sunProduced = true;
            return this.createSun();
        }
        return null;
    }

    createSun() {
        this.sunProduced = false;
        return {
            x: this.position.x,
            y: this.position.y - 20,
            amount: this.sunProductionAmount
        };
    }

    drawImage(ctx) {
        ctx.fillStyle = '#ffd54f';
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y, 25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ff9800';
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const petalX = this.position.x + Math.cos(angle) * 18;
            const petalY = this.position.y + Math.sin(angle) * 18;
            ctx.beginPath();
            ctx.arc(petalX, petalY, 8, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#795548';
        ctx.fillRect(this.position.x - 3, this.position.y + 20, 6, 15);
    }
}
