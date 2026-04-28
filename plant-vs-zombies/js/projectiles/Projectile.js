import { Vector2 } from '../utils/Vector2.js';

export class Projectile {
    constructor(x, y, type) {
        this.position = new Vector2(x, y);
        this.type = type;
        this.speed = 5;
        this.damage = 20;
        this.width = 20;
        this.height = 20;
        this.isDead = false;
        this.slowDuration = 0;
        this.slowFactor = 1;
        this.rotation = 0;
    }

    update(deltaTime) {
        this.position.x += this.speed;
        this.rotation += 0.1;

        if (this.position.x > 900) {
            this.isDead = true;
        }
    }

    getRect() {
        return {
            x: this.position.x - this.width / 2,
            y: this.position.y - this.height / 2,
            width: this.width,
            height: this.height
        };
    }

    draw(ctx) {
        ctx.save();
        this.drawImage(ctx);
        ctx.restore();
    }

    drawImage(ctx) {
        ctx.fillStyle = '#8bc34a';
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y, this.width / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}
