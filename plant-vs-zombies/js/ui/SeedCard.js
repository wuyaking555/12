import { PLANT_CONFIG, PLANT_TYPES, COLORS } from '../utils/Constants.js';

export class SeedCard {
    constructor(type, x, y, width, height) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.config = PLANT_CONFIG[type];
        this.isSelected = false;
        this.isReady = true;
        this.cooldownTimer = 0;
        this.isHovered = false;
    }

    update(deltaTime) {
        if (!this.isReady) {
            this.cooldownTimer += deltaTime;
            if (this.cooldownTimer >= this.config.cooldown) {
                this.cooldownTimer = 0;
                this.isReady = true;
            }
        }
    }

    startCooldown() {
        this.isReady = false;
        this.cooldownTimer = 0;
    }

    canAfford(sunAmount) {
        return sunAmount >= this.config.cost && this.isReady;
    }

    draw(ctx, sunAmount) {
        ctx.save();

        const canAfford = this.canAfford(sunAmount);

        ctx.fillStyle = canAfford ? '#f5f5dc' : '#d3d3d3';
        ctx.fillRect(this.x, this.y, this.width, this.height);

        ctx.strokeStyle = this.isSelected ? COLORS.CARD_BORDER_SELECTED :
                          !canAfford ? COLORS.CARD_BORDER_DISABLED : COLORS.CARD_BORDER;
        ctx.lineWidth = this.isSelected ? 4 : 2;
        ctx.strokeRect(this.x, this.y, this.width, this.height);

        this.drawPlantIcon(ctx);

        ctx.fillStyle = '#333';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(this.getPlantName(), this.x + this.width / 2, this.y + this.height - 35);

        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 14px Arial';
        ctx.fillText(this.config.cost, this.x + this.width / 2, this.y + this.height - 15);

        if (!this.isReady) {
            const progress = this.cooldownTimer / this.config.cooldown;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(this.x, this.y, this.width, this.height * (1 - progress));

            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px Arial';
            const remainingSeconds = Math.ceil((this.config.cooldown - this.cooldownTimer) / 1000);
            ctx.fillText(remainingSeconds + 's', this.x + this.width / 2, this.y + this.height / 2);
        }

        if (this.isHovered) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x - 2, this.y - 2, this.width + 4, this.height + 4);
        }

        ctx.restore();
    }

    drawPlantIcon(ctx) {
        const cx = this.x + this.width / 2;
        const cy = this.y + 30;

        switch(this.type) {
            case PLANT_TYPES.SUNFLOWER:
                ctx.fillStyle = '#ffd54f';
                ctx.beginPath();
                ctx.arc(cx, cy, 15, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#ff9800';
                for (let i = 0; i < 8; i++) {
                    const angle = (i / 8) * Math.PI * 2;
                    const px = cx + Math.cos(angle) * 12;
                    const py = cy + Math.sin(angle) * 12;
                    ctx.beginPath();
                    ctx.arc(px, py, 5, 0, Math.PI * 2);
                    ctx.fill();
                }
                break;

            case PLANT_TYPES.PEASHOOTER:
                ctx.fillStyle = '#4caf50';
                ctx.beginPath();
                ctx.ellipse(cx, cy, 15, 18, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#2e7d32';
                ctx.beginPath();
                ctx.arc(cx + 10, cy - 3, 8, 0, Math.PI * 2);
                ctx.fill();
                break;

            case PLANT_TYPES.WALLNUT:
                ctx.fillStyle = '#8d6e63';
                ctx.beginPath();
                ctx.ellipse(cx, cy, 18, 20, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#6d4c41';
                ctx.beginPath();
                ctx.arc(cx - 6, cy - 6, 4, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(cx + 5, cy + 3, 3, 0, Math.PI * 2);
                ctx.fill();
                break;

            case PLANT_TYPES.SNOWPEA:
                ctx.fillStyle = '#81d4fa';
                ctx.beginPath();
                ctx.ellipse(cx, cy, 15, 18, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#4fc3f7';
                ctx.beginPath();
                ctx.arc(cx + 10, cy - 3, 8, 0, Math.PI * 2);
                ctx.fill();
                break;

            case PLANT_TYPES.CHERRYBOMB:
                ctx.fillStyle = '#c62828';
                ctx.beginPath();
                ctx.arc(cx, cy, 18, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#4caf50';
                ctx.fillRect(cx - 3, cy - 25, 6, 10);
                break;

            case PLANT_TYPES.REPEATER:
                ctx.fillStyle = '#66bb6a';
                ctx.beginPath();
                ctx.ellipse(cx - 8, cy, 12, 16, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(cx + 8, cy, 12, 16, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#388e3c';
                ctx.beginPath();
                ctx.arc(cx - 5, cy - 5, 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(cx + 18, cy - 5, 6, 0, Math.PI * 2);
                ctx.fill();
                break;
        }
    }

    getPlantName() {
        const names = {
            [PLANT_TYPES.SUNFLOWER]: '向日葵',
            [PLANT_TYPES.PEASHOOTER]: '豌豆射手',
            [PLANT_TYPES.WALLNUT]: '坚果墙',
            [PLANT_TYPES.SNOWPEA]: '寒冰射手',
            [PLANT_TYPES.CHERRYBOMB]: '樱桃炸弹',
            [PLANT_TYPES.REPEATER]: '双发射手'
        };
        return names[this.type] || this.type;
    }

    isPointInside(px, py) {
        return px >= this.x && px <= this.x + this.width &&
               py >= this.y && py <= this.y + this.height;
    }
}
