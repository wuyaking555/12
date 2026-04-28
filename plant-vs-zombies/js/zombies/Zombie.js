import { Vector2 } from '../utils/Vector2.js';
import { CELL_WIDTH, CELL_HEIGHT, ANIMATION } from '../utils/Constants.js';

export class Zombie {
    constructor(row, type, x = -100) {
        this.row = row;
        this.type = type;
        this.position = new Vector2(x, 0);
        this.position.y = row * CELL_HEIGHT + CELL_HEIGHT / 2 + 40;
        this.health = 100;
        this.maxHealth = 100;
        this.speed = 0.3;
        this.attack = 10;
        this.width = 50;
        this.height = 80;
        this.isAttacking = false;
        this.isDead = false;
        this.isSlowed = false;
        this.slowTimer = 0;
        this.animTimer = 0;
        this.animFrame = 0;
        this.direction = -1;
        this.attackTimer = 0;
        this.accessoryHealth = 0;
        this.accessoryType = null;
        this.deathTimer = 0;
        this.isDying = false;
    }

    update(deltaTime) {
        if (this.isDying) {
            this.deathTimer += deltaTime;
            if (this.deathTimer > ANIMATION.DEATH_FADE_DURATION) {
                this.isDead = true;
            }
            return;
        }

        if (this.slowTimer > 0) {
            this.slowTimer -= deltaTime;
            if (this.slowTimer <= 0) {
                this.isSlowed = false;
            }
        }

        this.animTimer += deltaTime;
        if (this.animTimer > 150) {
            this.animFrame = (this.animFrame + 1) % 2;
            this.animTimer = 0;
        }

        if (this.isAttacking) {
            this.attackTimer += deltaTime;
        } else {
            const currentSpeed = this.isSlowed ? this.speed * ANIMATION.SLOW_FACTOR : this.speed;
            this.position.x += currentSpeed * this.direction;
        }
    }

    takeDamage(amount, isSlow = false) {
        this.health -= amount;
        if (isSlow) {
            this.isSlowed = true;
            this.slowTimer = ANIMATION.SLOW_DURATION;
        }
        if (this.health <= 0) {
            this.health = 0;
            this.isDying = true;
        }
    }

    takeAccessoryDamage(amount) {
        if (this.accessoryHealth > 0) {
            this.accessoryHealth -= amount;
            if (this.accessoryHealth <= 0) {
                this.accessoryHealth = 0;
                this.accessoryType = null;
            }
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
        if (this.isDying) {
            const alpha = 1 - (this.deathTimer / ANIMATION.DEATH_FADE_DURATION);
            ctx.globalAlpha = alpha;
        }
        if (this.isSlowed) {
            ctx.filter = 'brightness(1.3) saturate(0.5) hue-rotate(180deg)';
        }
        this.drawImage(ctx);
        ctx.restore();
    }

    drawImage(ctx) {
        ctx.fillStyle = '#5a8a3a';
        ctx.fillRect(
            this.position.x - this.width / 2,
            this.position.y - this.height / 2,
            this.width,
            this.height
        );
    }

    drawHealthBar(ctx) {
        if (this.health < this.maxHealth || this.accessoryHealth > 0) {
            const barWidth = this.width;
            const barHeight = 4;
            const x = this.position.x - barWidth / 2;
            const y = this.position.y - this.height / 2 - 8;

            ctx.fillStyle = '#333';
            ctx.fillRect(x, y, barWidth, barHeight);

            const healthPercent = this.health / this.maxHealth;
            ctx.fillStyle = '#f44336';
            ctx.fillRect(x, y, barWidth * healthPercent, barHeight);

            if (this.accessoryHealth > 0) {
                const accY = y - 4;
                ctx.fillStyle = '#333';
                ctx.fillRect(x, accY, barWidth, barHeight);
                const accPercent = this.accessoryHealth / (this.maxHealth * 2);
                ctx.fillStyle = '#ff9800';
                ctx.fillRect(x, accY, barWidth * accPercent, barHeight);
            }
        }
    }
}
