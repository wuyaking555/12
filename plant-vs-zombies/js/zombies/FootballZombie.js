import { Zombie } from './Zombie.js';
import { ZOMBIE_CONFIG, ZOMBIE_TYPES } from '../utils/Constants.js';

export class FootballZombie extends Zombie {
    constructor(row, x) {
        super(row, ZOMBIE_TYPES.FOOTBALL, x);
        const config = ZOMBIE_CONFIG[ZOMBIE_TYPES.FOOTBALL];
        this.health = config.health;
        this.maxHealth = config.health;
        this.speed = config.speed;
        this.attack = config.attack;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(
            this.position.x - this.width / 2,
            this.position.y - this.height / 2,
            this.width,
            this.height * 0.65
        );

        ctx.fillStyle = '#795548';
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y - this.height / 2 + 8, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#33691e';
        const legOffset = this.animFrame === 0 ? -8 : 8;
        ctx.fillRect(
            this.position.x - 12,
            this.position.y + this.height * 0.2,
            10, 25 + legOffset
        );
        ctx.fillRect(
            this.position.x + 2,
            this.position.y + this.height * 0.2,
            10, 25 - legOffset
        );
    }
}
