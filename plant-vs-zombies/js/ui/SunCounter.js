import { COLORS } from '../utils/Constants.js';

export class SunCounter {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 100;
        this.height = 50;
        this.sunAmount = 150;
        this.displayAmount = 150;
        this.iconX = x + 15;
        this.iconY = y + 25;
        this.textX = x + 50;
        this.textY = y + 30;
    }

    update(deltaTime) {
        if (this.displayAmount !== this.sunAmount) {
            const diff = this.sunAmount - this.displayAmount;
            this.displayAmount += Math.sign(diff) * Math.max(1, Math.abs(diff) * 0.1);
            if (Math.abs(this.displayAmount - this.sunAmount) < 1) {
                this.displayAmount = this.sunAmount;
            }
        }
    }

    setSunAmount(amount) {
        this.sunAmount = amount;
    }

    getSunAmount() {
        return this.sunAmount;
    }

    addSun(amount) {
        this.sunAmount += amount;
    }

    spendSun(amount) {
        if (this.sunAmount >= amount) {
            this.sunAmount -= amount;
            return true;
        }
        return false;
    }

    draw(ctx) {
        ctx.save();

        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.roundRect(this.x, this.y, this.width, this.height, 8);
        ctx.fill();

        ctx.fillStyle = '#ffd54f';
        ctx.beginPath();
        ctx.arc(this.iconX, this.iconY, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffca28';
        ctx.beginPath();
        ctx.arc(this.iconX, this.iconY, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff9c4';
        ctx.beginPath();
        ctx.arc(this.iconX - 3, this.iconY - 3, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ff8f00';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(this.iconX + Math.cos(angle) * 14, this.iconY + Math.sin(angle) * 14);
            ctx.lineTo(this.iconX + Math.cos(angle) * 19, this.iconY + Math.sin(angle) * 19);
            ctx.stroke();
        }

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 22px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = '#000';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        ctx.fillText(Math.floor(this.displayAmount), this.textX, this.textY);

        ctx.restore();
    }

    getCollectPosition() {
        return { x: this.iconX, y: this.iconY };
    }
}
