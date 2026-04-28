import { Zombie } from './Zombie.js';
import { ZOMBIE_CONFIG, ZOMBIE_TYPES } from '../utils/Constants.js';

export class FlagZombie extends Zombie {
    constructor(row, x) {
        super(row, ZOMBIE_TYPES.FLAG, x);
        const config = ZOMBIE_CONFIG[ZOMBIE_TYPES.FLAG];
        this.health = config.health;
        this.maxHealth = config.health;
        this.speed = config.speed;
        this.attack = config.attack;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#8bc34a';
        ctx.fillRect(
            this.position.x - this.width / 2,
            this.position.y - this.height / 2,
            this.width,
            this.height * 0.6
        );

        ctx.fillStyle = '#689f38';
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y - this.height / 2 + 10, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f44336';
        ctx.fillRect(this.position.x + 15, this.position.y - this.height / 2 - 40, 5, 50);
        ctx.fillRect(this.position.x + 20, this.position.y - this.height / 2 - 40, 25, 18);
    }
}
