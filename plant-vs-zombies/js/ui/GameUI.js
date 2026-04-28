import { SeedCard } from './SeedCard.js';
import { SunCounter } from './SunCounter.js';
import { WaveIndicator } from './WaveIndicator.js';
import { PLANT_TYPES, GAME_WIDTH, TOOLBAR_HEIGHT, SEED_PANEL_HEIGHT } from '../utils/Constants.js';

export class GameUI {
    constructor() {
        this.seedCards = [];
        this.sunCounter = new SunCounter(20, 15);
        this.waveIndicator = new WaveIndicator(GAME_WIDTH - 170, 17);
        this.pauseButton = { x: GAME_WIDTH - 60, y: 15, width: 45, height: 45 };
        this.initSeedCards();
    }

    initSeedCards() {
        const cardWidth = 70;
        const cardHeight = 90;
        const startX = 180;
        const startY = 10;
        const gap = 10;

        const plantTypes = [
            PLANT_TYPES.SUNFLOWER,
            PLANT_TYPES.PEASHOOTER,
            PLANT_TYPES.WALLNUT,
            PLANT_TYPES.SNOWPEA,
            PLANT_TYPES.CHERRYBOMB,
            PLANT_TYPES.REPEATER
        ];

        plantTypes.forEach((type, index) => {
            const x = startX + index * (cardWidth + gap);
            this.seedCards.push(new SeedCard(type, x, startY, cardWidth, cardHeight));
        });
    }

    update(deltaTime) {
        this.seedCards.forEach(card => card.update(deltaTime));
        this.sunCounter.update(deltaTime);
        this.waveIndicator.update(deltaTime);
    }

    selectCard(index) {
        this.seedCards.forEach((card, i) => {
            card.isSelected = i === index;
        });
    }

    deselectAllCards() {
        this.seedCards.forEach(card => card.isSelected = false);
    }

    getSelectedCard() {
        return this.seedCards.find(card => card.isSelected);
    }

    startCooldownForCard(type) {
        const card = this.seedCards.find(c => c.type === type);
        if (card) {
            card.startCooldown();
        }
    }

    isCardReady(type, sunAmount) {
        const card = this.seedCards.find(c => c.type === type);
        return card && card.canAfford(sunAmount);
    }

    handleClick(x, y) {
        for (let i = 0; i < this.seedCards.length; i++) {
            if (this.seedCards[i].isPointInside(x, y)) {
                return { type: 'card', index: i };
            }
        }

        if (this.isPointInPauseButton(x, y)) {
            return { type: 'pause' };
        }

        return null;
    }

    handleMouseMove(x, y) {
        this.seedCards.forEach(card => {
            card.isHovered = card.isPointInside(x, y);
        });
    }

    isPointInPauseButton(x, y) {
        return x >= this.pauseButton.x && x <= this.pauseButton.x + this.pauseButton.width &&
               y >= this.pauseButton.y && y <= this.pauseButton.y + this.pauseButton.height;
    }

    draw(ctx) {
        this.drawToolbar(ctx);
        this.seedCards.forEach(card => card.draw(ctx, this.sunCounter.getSunAmount()));
        this.sunCounter.draw(ctx);
        this.waveIndicator.draw(ctx);
        this.drawPauseButton(ctx);
        this.drawSeedPanel(ctx);
    }

    drawToolbar(ctx) {
        ctx.fillStyle = '#b8c4a8';
        ctx.fillRect(0, 0, GAME_WIDTH, TOOLBAR_HEIGHT);

        ctx.strokeStyle = '#8b7355';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, TOOLBAR_HEIGHT - 2);
        ctx.lineTo(GAME_WIDTH, TOOLBAR_HEIGHT - 2);
        ctx.stroke();
    }

    drawSeedPanel(ctx) {
        const panelY = TOOLBAR_HEIGHT + 5 * 80;
        ctx.fillStyle = '#c4d4a8';
        ctx.fillRect(0, panelY, GAME_WIDTH, SEED_PANEL_HEIGHT);

        ctx.strokeStyle = '#8b7355';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, panelY + 2);
        ctx.lineTo(GAME_WIDTH, panelY + 2);
        ctx.stroke();
    }

    drawPauseButton(ctx) {
        const btn = this.pauseButton;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        ctx.roundRect(btn.x, btn.y, btn.width, btn.height, 8);
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.fillRect(btn.x + 12, btn.y + 12, 6, 20);
        ctx.fillRect(btn.x + 26, btn.y + 12, 6, 20);
    }

    setSunAmount(amount) {
        this.sunCounter.setSunAmount(amount);
    }

    getSunAmount() {
        return this.sunCounter.getSunAmount();
    }

    addSun(amount) {
        this.sunCounter.addSun(amount);
    }

    spendSun(amount) {
        return this.sunCounter.spendSun(amount);
    }

    getCollectPosition() {
        return this.sunCounter.getCollectPosition();
    }

    setWave(wave) {
        this.waveIndicator.setWave(wave);
    }

    showWaveWarning() {
        this.waveIndicator.showWarning();
    }
}
