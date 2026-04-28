import { Plant } from './Plant.js';
import { PLANT_CONFIG, PLANT_TYPES } from '../utils/Constants.js';

export class Wallnut extends Plant {
    constructor(row, col) {
        super(row, col, PLANT_TYPES.WALLNUT);
        const config = PLANT_CONFIG[PLANT_TYPES.WALLNUT];
        this.health = config.health;
        this.maxHealth = config.health;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#8d6e63';
        ctx.beginPath();
        ctx.ellipse(this.position.x, this.position.y, 28, 32, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#6d4c41';
        ctx.beginPath();
        ctx.arc(this.position.x - 10, this.position.y - 10, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.position.x + 8, this.position.y + 5, 5, 0, Math.PI * 2);
        ctx.fill();

        if (this.health < this.maxHealth * 0.5) {
            ctx.strokeStyle = '#4e342e';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(this.position.x - 15, this.position.y - 20);
            ctx.lineTo(this.position.x + 5, this.position.y + 10);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(this.position.x + 10, this.position.y - 15);
            ctx.lineTo(this.position.x - 5, this.position.y + 15);
            ctx.stroke();
        }
    }
}
