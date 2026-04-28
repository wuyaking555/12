import { GameMap } from './GameMap.js';
import { GameLoop } from './GameLoop.js';
import { EventManager } from './EventManager.js';
import { GameUI } from '../ui/GameUI.js';
import { WaveManager } from '../systems/WaveManager.js';
import { SunManager } from '../systems/SunManager.js';
import { AudioManager } from '../systems/AudioManager.js';
import { Sunflower } from '../entities/Sunflower.js';
import { Peashooter } from '../entities/Peashooter.js';
import { Wallnut } from '../entities/Wallnut.js';
import { SnowPea } from '../entities/SnowPea.js';
import { CherryBomb } from '../entities/CherryBomb.js';
import { Repeater } from '../entities/Repeater.js';
import { Pea } from '../projectiles/Pea.js';
import { SnowPea as SnowPeaProjectile } from '../projectiles/SnowPea.js';
import {
    GAME_STATES, GAME_WIDTH, GAME_HEIGHT, PLANT_TYPES,
    PROJECTILE_TYPES, CELL_WIDTH, CELL_HEIGHT, TOOLBAR_HEIGHT, WAVE_CONFIG, GRID_COLS
} from '../utils/Constants.js';
import { checkCollision, isInPlantingZone } from '../utils/helper.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.canvas.width = GAME_WIDTH;
        this.canvas.height = GAME_HEIGHT;
        console.log('Canvas initialized:', GAME_WIDTH, GAME_HEIGHT);

        this.gameMap = new GameMap();
        this.gameLoop = new GameLoop(this.update.bind(this));
        this.eventManager = new EventManager();
        this.eventManager.setCanvas(canvas);
        this.eventManager.bindEvents();

        this.ui = new GameUI();
        this.waveManager = new WaveManager();
        this.sunManager = new SunManager();
        this.audioManager = new AudioManager();

        this.state = GAME_STATES.MENU;
        console.log('Game state set to:', this.state);
        this.selectedPlantType = null;
        this.projectiles = [];
        this.zombies = [];
        this.particles = [];

        this.sunAmount = 150;
        this.score = 0;
        this.zombiesKilled = 0;
        this.sunCollected = 0;

        this.mouseX = 0;
        this.mouseY = 0;
        this.isMouseDown = false;

        this.lastTime = 0;
        this.preparationTime = WAVE_CONFIG.PREPARATION_TIME;
        this.preparationTimer = 0;

        this.initEventListeners();
        this.initWaveCallbacks();
        this.initSunCallbacks();
    }

    initEventListeners() {
        this.eventManager.on('click', (pos) => this.handleClick(pos));
        this.eventManager.on('mousemove', (pos) => this.handleMouseMove(pos));
        this.eventManager.on('mousedown', (pos) => this.handleMouseDown(pos));
        this.eventManager.on('mouseup', () => this.handleMouseUp());
    }

    initWaveCallbacks() {
        this.waveManager.onWaveStart = (wave) => {
            this.ui.setWave(wave);
            this.ui.showWaveWarning();
            this.audioManager.playWaveStartSound();
        };

        this.waveManager.onWaveEnd = (wave) => {
            if (this.waveManager.isLastWave()) {
                this.victory();
            } else {
                this.startPreparation();
            }
        };
    }

    initSunCallbacks() {
        this.sunManager.onSunCreated = (sun) => {
        };
    }

    start() {
        try {
            this.audioManager.init();
        } catch (e) {
            console.warn('Audio init failed:', e);
        }
        this.gameLoop.start();
        this.render();
    }

    startGame() {
        this.state = GAME_STATES.PLAYING;
        this.gameMap.reset();
        this.sunManager.reset();
        this.projectiles = [];
        this.zombies = [];
        this.particles = [];
        this.sunAmount = 150;
        this.score = 0;
        this.zombiesKilled = 0;
        this.sunCollected = 0;
        this.selectedPlantType = null;
        this.ui.setSunAmount(this.sunAmount);
        this.waveManager.currentWave = 0;
        this.startPreparation();
        this.audioManager.playBGM();
    }

    startPreparation() {
        this.waveManager.startPreparation();
        this.preparationTimer = 0;
    }

    update(deltaTime) {
        if (this.state !== GAME_STATES.PLAYING) return;

        this.preparationTimer += deltaTime;

        if (this.waveManager.isInPreparation() && this.preparationTimer >= WAVE_CONFIG.PREPARATION_TIME) {
            this.waveManager.endPreparation();
            this.waveManager.startWave();
        }

        this.updatePlants(deltaTime);
        this.updateZombies(deltaTime);
        this.updateProjectiles(deltaTime);
        this.sunManager.update(deltaTime);
        this.ui.update(deltaTime);

        this.checkProjectileZombieCollisions();
        this.checkZombiePlantCollisions();

        const newZombie = this.waveManager.update(deltaTime, this.zombies.length);
        if (newZombie) {
            this.zombies.push(newZombie);
        }

        this.gameMap.clearDeadPlants();
        this.zombies = this.zombies.filter(z => !z.isDead);

        if (this.checkGameOver()) {
            this.gameOver();
        }
    }

    updatePlants(deltaTime) {
        const plants = this.gameMap.getPlants();

        for (const plant of plants) {
            plant.update(deltaTime);

            if (plant.type === PLANT_TYPES.SUNFLOWER) {
                const sunData = plant.update(deltaTime);
                if (sunData) {
                    this.sunManager.createSunflowerSun(sunData.x, sunData.y);
                    this.audioManager.playSunProducedSound();
                }
            }

            if (plant.type === PLANT_TYPES.PEASHOOTER || plant.type === PLANT_TYPES.SNOWPEA || plant.type === PLANT_TYPES.REPEATER) {
                const shootData = plant.shoot();
                if (shootData) {
                    this.createProjectile(shootData);
                }
            }

            if (plant.type === PLANT_TYPES.CHERRYBOMB && !plant.hasExploded) {
                plant.explode();
            }

            if (plant.isExploding) {
                const explosionInfo = plant.update(deltaTime);
                if (explosionInfo) {
                    this.handleExplosion(explosionInfo);
                }
            }
        }
    }

    updateZombies(deltaTime) {
        for (const zombie of this.zombies) {
            zombie.update(deltaTime);

            if (zombie.position.x < -50) {
                zombie.isDead = true;
            }
        }
    }

    updateProjectiles(deltaTime) {
        for (const projectile of this.projectiles) {
            projectile.update(deltaTime);
        }
        this.projectiles = this.projectiles.filter(p => !p.isDead);
    }

    createProjectile(shootData) {
        let projectile;
        if (shootData.type === 'pea') {
            projectile = new Pea(shootData.x, shootData.y);
        } else if (shootData.type === 'snowpea') {
            projectile = new SnowPeaProjectile(shootData.x, shootData.y);
        }
        projectile.damage = shootData.damage;
        this.projectiles.push(projectile);
        this.audioManager.playShootSound();
    }

    handleExplosion(explosionInfo) {
        const { row, col, radius, damage } = explosionInfo;

        for (let r = row - radius; r <= row + radius; r++) {
            for (let c = col - radius; c <= col + radius; c++) {
                const zombie = this.zombies.find(z => z.row === r && Math.abs(z.position.x / CELL_WIDTH - c) < 1.5);
                if (zombie) {
                    zombie.takeDamage(damage);
                }

                const plant = this.gameMap.getPlant(r, c);
                if (plant && plant !== this) {
                    plant.takeDamage(damage);
                }
            }
        }

        this.audioManager.playCherryBombSound();
        this.createExplosionParticles(col * CELL_WIDTH + CELL_WIDTH / 2, TOOLBAR_HEIGHT + row * CELL_HEIGHT + CELL_HEIGHT / 2);
    }

    createExplosionParticles(x, y) {
        for (let i = 0; i < 20; i++) {
            this.particles.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                radius: Math.random() * 8 + 4,
                color: Math.random() > 0.5 ? '#ff5722' : '#ffc107',
                alpha: 1,
                decay: 0.02
            });
        }
    }

    checkProjectileZombieCollisions() {
        for (const projectile of this.projectiles) {
            if (projectile.isDead) continue;

            for (const zombie of this.zombies) {
                if (zombie.isDead || zombie.isDying) continue;

                if (checkCollision(projectile.getRect(), zombie.getRect())) {
                    const isSlow = projectile.type === PROJECTILE_TYPES.SNOWPEA;
                    zombie.takeDamage(projectile.damage, isSlow);
                    projectile.isDead = true;
                    this.audioManager.playHitSound();

                    if (zombie.isDying) {
                        this.zombiesKilled++;
                        this.score += 100;
                        this.audioManager.playZombieDeathSound();
                    }
                    break;
                }
            }
        }
    }

    checkZombiePlantCollisions() {
        for (const zombie of this.zombies) {
            if (zombie.isDead || zombie.isDying) continue;

            zombie.isAttacking = false;
            const zombieRect = zombie.getRect();

            const plants = this.gameMap.getPlants();
            for (const plant of plants) {
                if (plant.isDead) continue;

                if (checkCollision(zombieRect, plant.getRect())) {
                    zombie.isAttacking = true;
                    plant.takeDamage(zombie.attack * 0.016);
                    break;
                }
            }
        }
    }

    checkGameOver() {
        for (const zombie of this.zombies) {
            if (zombie.position.x < 30) {
                return true;
            }
        }
        return false;
    }

    handleClick(pos) {
        this.mouseX = pos.x;
        this.mouseY = pos.y;

        if (this.state === GAME_STATES.MENU) {
            if (this.isClickInMenu(pos)) {
                this.startGame();
            }
            return;
        }

        if (this.state === GAME_STATES.PAUSED) {
            return;
        }

        if (this.state === GAME_STATES.VICTORY || this.state === GAME_STATES.DEFEAT) {
            this.state = GAME_STATES.MENU;
            return;
        }

        if (pos.y >= TOOLBAR_HEIGHT && pos.y < TOOLBAR_HEIGHT + 5 * CELL_HEIGHT) {
            const cardAction = this.ui.handleClick(pos.x, pos.y);
            if (cardAction) {
                if (cardAction.type === 'card') {
                    const plantTypes = [
                        PLANT_TYPES.SUNFLOWER,
                        PLANT_TYPES.PEASHOOTER,
                        PLANT_TYPES.WALLNUT,
                        PLANT_TYPES.SNOWPEA,
                        PLANT_TYPES.CHERRYBOMB,
                        PLANT_TYPES.REPEATER
                    ];
                    this.selectedPlantType = plantTypes[cardAction.index];
                    this.ui.selectCard(cardAction.index);
                } else if (cardAction.type === 'pause') {
                    this.togglePause();
                }
                return;
            }

            const sun = this.sunManager.getSunAtPosition(pos.x, pos.y);
            if (sun) {
                const collectPos = this.ui.getCollectPosition();
                const collected = this.sunManager.collectSun(sun, collectPos.x, collectPos.y);
                if (collected) {
                    this.addSun(sun.amount);
                    this.sunCollected++;
                    this.audioManager.playCollectSound();
                }
                return;
            }

            if (this.selectedPlantType) {
                const cell = this.gameMap.getCellFromPixel(pos.x, pos.y);
                if (this.gameMap.isPlantingZone(cell.col) && this.gameMap.isPositionEmpty(cell.row, cell.col)) {
                    this.plantSelectedPlant(cell.row, cell.col);
                }
            }
        } else if (pos.y >= TOOLBAR_HEIGHT + 5 * CELL_HEIGHT) {
            this.selectedPlantType = null;
            this.ui.deselectAllCards();
        }
    }

    plantSelectedPlant(row, col) {
        const plantTypes = {
            [PLANT_TYPES.SUNFLOWER]: Sunflower,
            [PLANT_TYPES.PEASHOOTER]: Peashooter,
            [PLANT_TYPES.WALLNUT]: Wallnut,
            [PLANT_TYPES.SNOWPEA]: SnowPea,
            [PLANT_TYPES.CHERRYBOMB]: CherryBomb,
            [PLANT_TYPES.REPEATER]: Repeater
        };

        const plantClass = plantTypes[this.selectedPlantType];
        if (!plantClass) return;

        const costs = {
            [PLANT_TYPES.SUNFLOWER]: 50,
            [PLANT_TYPES.PEASHOOTER]: 100,
            [PLANT_TYPES.WALLNUT]: 50,
            [PLANT_TYPES.SNOWPEA]: 175,
            [PLANT_TYPES.CHERRYBOMB]: 150,
            [PLANT_TYPES.REPEATER]: 200
        };

        const cost = costs[this.selectedPlantType];
        if (this.sunAmount >= cost) {
            const plant = new plantClass(row, col);
            this.gameMap.addPlant(plant);
            this.spendSun(cost);
            this.ui.startCooldownForCard(this.selectedPlantType);
            this.audioManager.playPlantSound();
            this.score += 10;
        }

        this.selectedPlantType = null;
        this.ui.deselectAllCards();
    }

    handleMouseMove(pos) {
        this.mouseX = pos.x;
        this.mouseY = pos.y;
        this.ui.handleMouseMove(pos.x, pos.y);
    }

    handleMouseDown(pos) {
        this.isMouseDown = true;
    }

    handleMouseUp() {
        this.isMouseDown = false;
    }

    isClickInMenu(pos) {
        return pos.x >= GAME_WIDTH / 2 - 120 && pos.x <= GAME_WIDTH / 2 + 120 &&
               pos.y >= 290 && pos.y <= 360;
    }

    togglePause() {
        if (this.state === GAME_STATES.PLAYING) {
            this.state = GAME_STATES.PAUSED;
        } else if (this.state === GAME_STATES.PAUSED) {
            this.state = GAME_STATES.PLAYING;
        }
    }

    victory() {
        this.state = GAME_STATES.VICTORY;
        this.score += this.waveManager.getCurrentWave() * 1000;
        this.audioManager.stopBGM();
        this.audioManager.playVictorySound();
    }

    gameOver() {
        this.state = GAME_STATES.DEFEAT;
        this.audioManager.stopBGM();
        this.audioManager.playGameOverSound();
    }

    addSun(amount) {
        this.sunAmount += amount;
        this.ui.setSunAmount(this.sunAmount);
    }

    spendSun(amount) {
        this.sunAmount -= amount;
        this.ui.setSunAmount(this.sunAmount);
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        console.log('Rendering, state:', this.state);

        if (this.state === GAME_STATES.MENU) {
            console.log('Rendering menu...');
            this.renderMenu();
        } else {
            console.log('Rendering game...');
            this.renderGame();
        }

        requestAnimationFrame(() => this.render());
    }

    forceRender() {
        this.render();
    }

    renderMenu() {
        const ctx = this.ctx;

        const gradient = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
        gradient.addColorStop(0, '#1a237e');
        gradient.addColorStop(1, '#4a148c');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        ctx.fillStyle = '#4caf50';
        ctx.fillRect(0, GAME_HEIGHT - 200, GAME_WIDTH, 200);
        ctx.fillStyle = '#388e3c';
        ctx.fillRect(0, GAME_HEIGHT - 100, GAME_WIDTH, 100);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.shadowColor = '#000';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 3;
        ctx.fillText('植物大战僵尸', GAME_WIDTH / 2, 150);

        ctx.font = 'bold 24px Arial';
        ctx.fillStyle = '#8bc34a';
        ctx.fillText('Plants vs Zombies', GAME_WIDTH / 2, 200);

        ctx.fillStyle = '#f5f5dc';
        ctx.beginPath();
        ctx.roundRect(GAME_WIDTH / 2 - 100, 300, 200, 50, 10);
        ctx.fill();

        ctx.fillStyle = '#333';
        ctx.font = 'bold 20px Arial';
        ctx.fillText('开始游戏', GAME_WIDTH / 2, 333);

        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }

    renderGame() {
        this.gameMap.draw(this.ctx);

        const plants = this.gameMap.getPlants();
        for (const plant of plants) {
            plant.draw(this.ctx);
        }

        for (const zombie of this.zombies) {
            zombie.draw(this.ctx);
        }

        for (const projectile of this.projectiles) {
            projectile.draw(this.ctx);
        }

        const suns = this.sunManager.getSuns();
        for (const sun of suns) {
            sun.draw(this.ctx);
        }

        this.renderParticles();

        if (this.waveManager.isInPreparation() && this.state === GAME_STATES.PLAYING) {
            this.renderPreparationUI();
        }

        if (this.state === GAME_STATES.PAUSED) {
            this.renderPauseScreen();
        }

        if (this.state === GAME_STATES.VICTORY) {
            this.renderVictoryScreen();
        }

        if (this.state === GAME_STATES.DEFEAT) {
            this.renderDefeatScreen();
        }

        if (this.selectedPlantType && this.mouseY >= TOOLBAR_HEIGHT && this.mouseY < TOOLBAR_HEIGHT + 5 * CELL_HEIGHT) {
            this.renderPlantPreview();
        }
    }

    renderPlantPreview() {
        const cell = this.gameMap.getCellFromPixel(this.mouseX, this.mouseY);
        if (this.gameMap.isPlantingZone(cell.col) && this.gameMap.isPositionEmpty(cell.row, cell.col)) {
            const pos = this.gameMap.getPixelCenter(cell.row, cell.col);
            this.ctx.globalAlpha = 0.5;
            this.ctx.fillStyle = '#7ec850';
            this.ctx.fillRect(pos.x - CELL_WIDTH / 2 + 5, pos.y - CELL_HEIGHT / 2 + 5, CELL_WIDTH - 10, CELL_HEIGHT - 10);
            this.ctx.globalAlpha = 1;
        }
    }

    renderParticles() {
        const ctx = this.ctx;
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;
            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
            } else {
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }
    }

    renderPreparationUI() {
        const ctx = this.ctx;
        const progress = Math.min(this.preparationTimer / WAVE_CONFIG.PREPARATION_TIME, 1);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(GAME_WIDTH / 2 - 150, GAME_HEIGHT / 2 - 40, 300, 80);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`第 ${this.waveManager.getCurrentWave() + 1} 波即将到来`, GAME_WIDTH / 2, GAME_HEIGHT / 2);

        ctx.fillStyle = '#4caf50';
        ctx.fillRect(GAME_WIDTH / 2 - 140, GAME_HEIGHT / 2 + 15, 280 * progress, 15);

        ctx.fillStyle = '#fff';
        ctx.font = '14px Arial';
        ctx.fillText(`${Math.ceil((WAVE_CONFIG.PREPARATION_TIME - this.preparationTimer) / 1000)}秒`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 30);
    }

    renderPauseScreen() {
        const ctx = this.ctx;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('游戏暂停', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 50);

        ctx.font = '24px Arial';
        ctx.fillText('点击任意位置继续', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20);
    }

    renderVictoryScreen() {
        const ctx = this.ctx;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        ctx.fillStyle = '#ffeb3b';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.shadowColor = '#000';
        ctx.shadowBlur = 10;
        ctx.fillText('胜利！', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 80);

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.font = '24px Arial';
        ctx.fillText(`得分: ${this.score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20);
        ctx.fillText(`消灭僵尸: ${this.zombiesKilled}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20);
        ctx.fillText(`收集阳光: ${this.sunCollected}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 60);

        ctx.font = '20px Arial';
        ctx.fillText('点击返回主菜单', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 120);
    }

    renderDefeatScreen() {
        const ctx = this.ctx;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        ctx.fillStyle = '#f44336';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.shadowColor = '#000';
        ctx.shadowBlur = 10;
        ctx.fillText('游戏结束', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 80);

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.font = '24px Arial';
        ctx.fillText(`存活波数: ${this.waveManager.getCurrentWave()}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20);
        ctx.fillText(`消灭僵尸: ${this.zombiesKilled}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20);
        ctx.fillText(`得分: ${this.score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 60);

        ctx.font = '20px Arial';
        ctx.fillText('点击返回主菜单', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 120);
    }
}
