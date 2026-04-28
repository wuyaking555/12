import { Zombie } from './Zombie.js';
import { ZOMBIE_CONFIG, ZOMBIE_TYPES } from '../utils/Constants.js';

export class ConeZombie extends Zombie {
    constructor(row, x) {
        super(row, ZOMBIE_TYPES.CONE, x);
        const config = ZOMBIE_CONFIG[ZOMBIE_TYPES.CONE];
        this.health = config.health;
        this.maxHealth = config.health;
        this.speed = config.speed;
        this.attack = config.attack;
        this.accessoryHealth = config.accessoryHealth;
        this.accessoryType = 'cone';
        this.maxAccessoryHealth = config.accessoryHealth;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#ff9800';
        ctx.beginPath();
        ctx.moveTo(this.position.x - 15, this.position.y - this.height / 2 - 5);
        ctx.lineTo(this.position.x + 15, this.position.y - this.height / 2 - 5);
        ctx.lineTo(this.position.x, this.position.y - this.height / 2 - 30);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#7cb342';
        ctx.fillRect(
            this.position.x - this.width / 2,
            this.position.y - this.height / 2 + 20,
            this.width,
            this.height * 0.6
        );

        ctx.fillStyle = '#558b2f';
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y - this.height / 2 + 30, 18, 0, Math.PI * 2);
        ctx.fill();
    }
}
