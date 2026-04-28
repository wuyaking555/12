import { WAVE_CONFIG, GRID_COLS, ZOMBIE_TYPES } from '../utils/Constants.js';
import { BasicZombie } from '../zombies/BasicZombie.js';
import { ConeZombie } from '../zombies/ConeZombie.js';
import { BucketZombie } from '../zombies/BucketZombie.js';
import { FlagZombie } from '../zombies/FlagZombie.js';
import { FootballZombie } from '../zombies/FootballZombie.js';
import { getRandomInt } from '../utils/helper.js';

export class WaveManager {
    constructor() {
        this.currentWave = 0;
        this.totalWaves = WAVE_CONFIG.TOTAL_WAVES;
        this.isWaveActive = false;
        this.spawnQueue = [];
        this.spawnTimer = 0;
        this.spawnInterval = WAVE_CONFIG.SPAWN_INTERVAL;
        this.preparationTimer = 0;
        this.isPreparationPhase = true;
        this.onWaveStart = null;
        this.onWaveEnd = null;
    }

    startWave() {
        this.currentWave++;
        this.isWaveActive = true;
        this.spawnQueue = this.generateWaveZombies(this.currentWave);
        this.spawnTimer = 0;

        if (this.onWaveStart) {
            this.onWaveStart(this.currentWave);
        }
    }

    generateWaveZombies(wave) {
        const zombies = [];

        if (wave === 1) {
            for (let i = 0; i < 3; i++) {
                zombies.push({ type: ZOMBIE_TYPES.BASIC, delay: i * 1000 });
            }
        } else if (wave === 2 || wave === 3) {
            for (let i = 0; i < 4; i++) {
                zombies.push({
                    type: Math.random() > 0.5 ? ZOMBIE_TYPES.BASIC : ZOMBIE_TYPES.CONE,
                    delay: i * 800
                });
            }
        } else if (wave === 4 || wave === 5) {
            for (let i = 0; i < 5; i++) {
                const rand = Math.random();
                let type = ZOMBIE_TYPES.BASIC;
                if (rand > 0.6) type = ZOMBIE_TYPES.CONE;
                else if (rand > 0.3) type = ZOMBIE_TYPES.BUCKET;
                zombies.push({ type, delay: i * 700 });
            }
        } else if (wave === 6) {
            zombies.push({ type: ZOMBIE_TYPES.FLAG, delay: 0 });
            for (let i = 0; i < 6; i++) {
                const rand = Math.random();
                let type = ZOMBIE_TYPES.BASIC;
                if (rand > 0.5) type = ZOMBIE_TYPES.CONE;
                else if (rand > 0.2) type = ZOMBIE_TYPES.BUCKET;
                zombies.push({ type, delay: (i + 1) * 600 });
            }
        } else if (wave >= 7 && wave <= 9) {
            for (let i = 0; i < 7; i++) {
                const rand = Math.random();
                let type = ZOMBIE_TYPES.BASIC;
                if (rand > 0.7) type = ZOMBIE_TYPES.CONE;
                else if (rand > 0.4) type = ZOMBIE_TYPES.BUCKET;
                else if (rand > 0.2) type = ZOMBIE_TYPES.FLAG;
                zombies.push({ type, delay: i * 500 });
            }
        } else if (wave === 10) {
            zombies.push({ type: ZOMBIE_TYPES.FLAG, delay: 0 });
            zombies.push({ type: ZOMBIE_TYPES.FOOTBALL, delay: 500 });
            for (let i = 0; i < 8; i++) {
                const rand = Math.random();
                let type = ZOMBIE_TYPES.BASIC;
                if (rand > 0.6) type = ZOMBIE_TYPES.CONE;
                else if (rand > 0.3) type = ZOMBIE_TYPES.BUCKET;
                else if (rand > 0.15) type = ZOMBIE_TYPES.FOOTBALL;
                zombies.push({ type, delay: (i + 2) * 400 });
            }
        }

        return zombies;
    }

    update(deltaTime, activeZombies) {
        if (this.isPreparationPhase) {
            this.preparationTimer += deltaTime;
            return null;
        }

        if (!this.isWaveActive) return null;

        this.spawnTimer += deltaTime;

        while (this.spawnQueue.length > 0 && this.spawnTimer >= this.spawnQueue[0].delay) {
            const zombieData = this.spawnQueue.shift();
            const zombie = this.createZombie(zombieData.type);
            if (zombie) {
                return zombie;
            }
        }

        if (this.spawnQueue.length === 0 && activeZombies === 0) {
            this.isWaveActive = false;
            if (this.onWaveEnd) {
                this.onWaveEnd(this.currentWave);
            }
        }

        return null;
    }

    createZombie(type) {
        const row = getRandomInt(0, 4);
        const startX = GRID_COLS * 80 + 50;

        switch (type) {
            case ZOMBIE_TYPES.BASIC:
                return new BasicZombie(row, startX);
            case ZOMBIE_TYPES.CONE:
                return new ConeZombie(row, startX);
            case ZOMBIE_TYPES.BUCKET:
                return new BucketZombie(row, startX);
            case ZOMBIE_TYPES.FLAG:
                return new FlagZombie(row, startX);
            case ZOMBIE_TYPES.FOOTBALL:
                return new FootballZombie(row, startX);
            default:
                return new BasicZombie(row, startX);
        }
    }

    startPreparation() {
        this.isPreparationPhase = true;
        this.preparationTimer = 0;
    }

    endPreparation() {
        this.isPreparationPhase = false;
    }

    getCurrentWave() {
        return this.currentWave;
    }

    isLastWave() {
        return this.currentWave >= this.totalWaves;
    }

    getPreparationProgress() {
        return Math.min(this.preparationTimer / WAVE_CONFIG.PREPARATION_TIME, 1);
    }

    isInPreparation() {
        return this.isPreparationPhase;
    }
}
