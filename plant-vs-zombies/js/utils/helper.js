import { GRID_COLS, GRID_ROWS, CELL_WIDTH, CELL_HEIGHT, TOOLBAR_HEIGHT } from './Constants.js';

export function getGridPosition(pixelX, pixelY) {
    const col = Math.floor(pixelX / CELL_WIDTH);
    const row = Math.floor((pixelY - TOOLBAR_HEIGHT) / CELL_HEIGHT);
    return { row, col };
}

export function getPixelPosition(row, col) {
    return {
        x: col * CELL_WIDTH + CELL_WIDTH / 2,
        y: TOOLBAR_HEIGHT + row * CELL_HEIGHT + CELL_HEIGHT / 2
    };
}

export function isInPlantingZone(col) {
    return col >= 0 && col < 4;
}

export function isValidGridPosition(row, col) {
    return row >= 0 && row < GRID_ROWS && col >= 0 && col < GRID_COLS;
}

export function isInGameBounds(x, y) {
    return x >= 0 && x < GRID_COLS * CELL_WIDTH &&
           y >= TOOLBAR_HEIGHT && y < TOOLBAR_HEIGHT + GRID_ROWS * CELL_HEIGHT;
}

export function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getRandomFloat(min, max) {
    return Math.random() * (max - min) + min;
}

export function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

export function lerp(start, end, t) {
    return start + (end - start) * t;
}

export function easeOutQuad(t) {
    return t * (2 - t);
}

export function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

export function formatTime(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function drawRotatedImage(ctx, image, x, y, width, height, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.drawImage(image, -width / 2, -height / 2, width, height);
    ctx.restore();
}

export function drawTextWithShadow(ctx, text, x, y, options = {}) {
    const {
        font = '16px Arial',
        fillStyle = '#ffffff',
        shadowColor = '#000000',
        shadowBlur = 2,
        shadowOffsetX = 1,
        shadowOffsetY = 1,
        textAlign = 'center',
        textBaseline = 'middle'
    } = options;

    ctx.save();
    ctx.font = font;
    ctx.textAlign = textAlign;
    ctx.textBaseline = textBaseline;
    ctx.shadowColor = shadowColor;
    ctx.shadowBlur = shadowBlur;
    ctx.shadowOffsetX = shadowOffsetX;
    ctx.shadowOffsetY = shadowOffsetY;
    ctx.fillStyle = fillStyle;
    ctx.fillText(text, x, y);
    ctx.restore();
}

export function playAnimationFrame(animation, progress) {
    const { duration, onUpdate, onComplete } = animation;
    const startTime = Date.now();

    function frame() {
        const elapsed = Date.now() - startTime;
        const t = Math.min(elapsed / duration, 1);

        if (onUpdate) onUpdate(t);

        if (t < 1) {
            requestAnimationFrame(frame);
        } else if (onComplete) {
            onComplete();
        }
    }

    requestAnimationFrame(frame);
}

export function createParticleEffect(x, y, color, count = 10) {
    const particles = [];
    for (let i = 0; i < count; i++) {
        particles.push({
            x,
            y,
            vx: getRandomFloat(-3, 3),
            vy: getRandomFloat(-3, 3),
            radius: getRandomFloat(2, 6),
            color,
            alpha: 1,
            decay: getRandomFloat(0.02, 0.05)
        });
    }
    return particles;
}

export function updateParticles(particles) {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }
    }
    return particles;
}

export function drawParticles(ctx, particles) {
    particles.forEach(p => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });
}

export function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

export function isPointInRect(x, y, rect) {
    return x >= rect.x && x <= rect.x + rect.width &&
           y >= rect.y && y <= rect.y + rect.height;
}

export class ObjectPool {
    constructor(factory, initialSize = 10) {
        this.factory = factory;
        this.pool = [];
        this.active = [];
        for (let i = 0; i < initialSize; i++) {
            this.pool.push(this.factory());
        }
    }

    acquire() {
        let obj;
        if (this.pool.length > 0) {
            obj = this.pool.pop();
        } else {
            obj = this.factory();
        }
        this.active.push(obj);
        return obj;
    }

    release(obj) {
        const index = this.active.indexOf(obj);
        if (index > -1) {
            this.active.splice(index, 1);
            this.pool.push(obj);
        }
    }

    releaseAll() {
        while (this.active.length > 0) {
            this.pool.push(this.active.pop());
        }
    }

    getActive() {
        return this.active;
    }
}
