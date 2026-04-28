import { Sun } from '../collectibles/Sun.js';
import { SUN_CONFIG, GRID_COLS, CELL_WIDTH, TOOLBAR_HEIGHT, CELL_HEIGHT } from '../utils/Constants.js';
import { getRandomInt, getRandomFloat } from '../utils/helper.js';

export class SunManager {
    constructor() {
        this.suns = [];
        this.dropTimer = 0;
        this.dropInterval = SUN_CONFIG.DROP_INTERVAL;
        this.sunflowerSuns = [];
        this.onSunCreated = null;
    }

    update(deltaTime) {
        this.dropTimer += deltaTime;

        if (this.dropTimer >= this.dropInterval) {
            this.dropTimer = 0;
            this.createSkySun();
        }

        for (let i = this.suns.length - 1; i >= 0; i--) {
            this.suns[i].update(deltaTime);
            if (this.suns[i].isDead) {
                this.suns.splice(i, 1);
            }
        }
    }

    createSkySun() {
        const x = getRandomFloat(50, GRID_COLS * CELL_WIDTH - 50);
        const sun = new Sun(x, TOOLBAR_HEIGHT + 20, false);
        sun.targetY = TOOLBAR_HEIGHT + getRandomFloat(50, 200);
        sun.isFalling = true;
        this.suns.push(sun);

        if (this.onSunCreated) {
            this.onSunCreated(sun);
        }

        return sun;
    }

    createSunflowerSun(x, y) {
        const sun = new Sun(x, y, true);
        sun.isFalling = false;
        sun.targetY = y;
        this.suns.push(sun);

        if (this.onSunCreated) {
            this.onSunCreated(sun);
        }

        return sun;
    }

    collectSun(sun, targetX, targetY) {
        sun.collect(targetX, targetY);
        return sun.amount;
    }

    getSunAtPosition(x, y) {
        for (const sun of this.suns) {
            if (!sun.isCollected && !sun.isDead) {
                const rect = sun.getRect();
                if (x >= rect.x && x <= rect.x + rect.width &&
                    y >= rect.y && y <= rect.y + rect.height) {
                    return sun;
                }
            }
        }
        return null;
    }

    getSuns() {
        return this.suns;
    }

    removeSun(sun) {
        const index = this.suns.indexOf(sun);
        if (index > -1) {
            this.suns.splice(index, 1);
        }
    }

    reset() {
        this.suns = [];
        this.dropTimer = 0;
    }
}
