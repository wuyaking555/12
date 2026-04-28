import { Zombie } from './Zombie.js';
import { ZOMBIE_CONFIG, ZOMBIE_TYPES } from '../utils/Constants.js';

export class BasicZombie extends Zombie {
    constructor(row, x) {
        super(row, ZOMBIE_TYPES.BASIC, x);
        const config = ZOMBIE_CONFIG[ZOMBIE_TYPES.BASIC];
        this.health = config.health;
        this.maxHealth = config.health;
        this.speed = config.speed;
        this.attack = config.attack;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#7cb342';
        ctx.fillRect(
            this.position.x - this.width / 2,
            this.position.y - this.height / 2,
            this.width,
            this.height * 0.6
        );

        ctx.fillStyle = '#558b2f';
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y - this.height / 2 + 10, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#33691e';
        const armOffset = this.animFrame === 0 ? -5 : 5;
        ctx.fillRect(
            this.position.x - this.width / 2 - 10,
            this.position.y - 10 + armOffset,
            10, 25
        );
        ctx.fillRect(
            this.position.x + this.width / 2,
            this.position.y - 10 - armOffset,
            10, 25
        );
    }
}
