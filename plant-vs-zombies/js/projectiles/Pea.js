import { Projectile } from './Projectile.js';
import { PROJECTILE_CONFIG, PROJECTILE_TYPES } from '../utils/Constants.js';

export class Pea extends Projectile {
    constructor(x, y) {
        super(x, y, PROJECTILE_TYPES.PEA);
        const config = PROJECTILE_CONFIG[PROJECTILE_TYPES.PEA];
        this.speed = config.speed;
        this.damage = config.damage;
    }

    drawImage(ctx) {
        ctx.fillStyle = '#8bc34a';
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#689f38';
        ctx.beginPath();
        ctx.arc(this.position.x - 3, this.position.y - 3, 4, 0, Math.PI * 2);
        ctx.fill();
    }
}
