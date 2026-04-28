import { COLORS, WAVE_CONFIG } from '../utils/Constants.js';

export class WaveIndicator {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 150;
        this.height = 45;
        this.currentWave = 0;
        this.totalWaves = WAVE_CONFIG.TOTAL_WAVES;
        this.isWarning = false;
        this.warningTimer = 0;
        this.displayWave = 0;
    }

    update(deltaTime) {
        if (this.displayWave !== this.currentWave) {
            this.displayWave = this.currentWave;
        }

        if (this.warningTimer > 0) {
            this.warningTimer -= deltaTime;
            if (this.warningTimer <= 0) {
                this.isWarning = false;
            }
        }
    }

    setWave(wave) {
        this.currentWave = wave;
    }

    showWarning() {
        this.isWarning = true;
        this.warningTimer = 3000;
    }

    draw(ctx) {
        ctx.save();

        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        ctx.roundRect(this.x, this.y, this.width, this.height, 8);
        ctx.fill();

        if (this.isWarning) {
            const flash = Math.sin(Date.now() * 0.01) > 0;
            if (flash) {
                ctx.strokeStyle = '#ff0000';
                ctx.lineWidth = 3;
                ctx.stroke();
            }
        }

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('波数', this.x + 10, this.y + 15);

        ctx.font = 'bold 20px Arial';
        ctx.fillStyle = this.currentWave >= this.totalWaves ? '#4caf50' : '#ff9800';
        ctx.fillText(`${this.displayWave} / ${this.totalWaves}`, this.x + 10, this.y + 32);

        ctx.restore();
    }
}
