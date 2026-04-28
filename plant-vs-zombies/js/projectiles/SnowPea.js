import { Projectile } from './Projectile.js';
import { PROJECTILE_CONFIG, PROJECTILE_TYPES, ANIMATION } from '../utils/Constants.js';

export class SnowPea extends Projectile {
    constructor(x, y) {
        super(x, y, PROJECTILE_TYPES.SNOWPEA);
        const config = PROJECTILE_CONFIG[PROJECTILE_TYPES.SNOWPEA];
        this.speed = config.speed;
        this.damage = config.damage;
        this.slowDuration = config.slowDuration;
        this.slowFactor = config.slowFactor;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#81d4fa';
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4fc3f7';
        ctx.beginPath();
        ctx.arc(this.position.x - 3, this.position.y - 3, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(this.position.x + 2, this.position.y + 2, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}
