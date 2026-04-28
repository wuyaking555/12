import { Zombie } from './Zombie.js';
import { ZOMBIE_CONFIG, ZOMBIE_TYPES } from '../utils/Constants.js';

export class BucketZombie extends Zombie {
    constructor(row, x) {
        super(row, ZOMBIE_TYPES.BUCKET, x);
        const config = ZOMBIE_CONFIG[ZOMBIE_TYPES.BUCKET];
        this.health = config.health;
        this.maxHealth = config.health;
        this.speed = config.speed;
        this.attack = config.attack;
        this.accessoryHealth = config.accessoryHealth;
        this.accessoryType = 'bucket';
        this.maxAccessoryHealth = config.accessoryHealth;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#78909c';
        ctx.beginPath();
        ctx.ellipse(this.position.x, this.position.y - this.height / 2 - 10, 22, 28, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#546e7a';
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
