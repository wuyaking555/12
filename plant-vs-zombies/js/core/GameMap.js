import { GRID_ROWS, GRID_COLS, CELL_WIDTH, CELL_HEIGHT, TOOLBAR_HEIGHT, COLORS, PLANTING_ZONE_COLS } from '../utils/Constants.js';

export class GameMap {
    constructor() {
        this.rows = GRID_ROWS;
        this.cols = GRID_COLS;
        this.cellWidth = CELL_WIDTH;
        this.cellHeight = CELL_HEIGHT;
        this.grid = [];
        this.initGrid();
    }

    initGrid() {
        for (let row = 0; row < this.rows; row++) {
            this.grid[row] = [];
            for (let col = 0; col < this.cols; col++) {
                this.grid[row][col] = null;
            }
        }
    }

    addPlant(plant) {
        if (this.isValidPosition(plant.row, plant.col)) {
            this.grid[plant.row][plant.col] = plant;
            return true;
        }
        return false;
    }

    removePlant(row, col) {
        if (this.isValidPosition(row, col)) {
            this.grid[row][col] = null;
        }
    }

    getPlant(row, col) {
        if (this.isValidPosition(row, col)) {
            return this.grid[row][col];
        }
        return null;
    }

    isValidPosition(row, col) {
        return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
    }

    isPlantingZone(col) {
        return col >= 0 && col < PLANTING_ZONE_COLS;
    }

    isPositionEmpty(row, col) {
        return this.isValidPosition(row, col) && this.grid[row][col] === null;
    }

    getCellFromPixel(pixelX, pixelY) {
        const col = Math.floor(pixelX / this.cellWidth);
        const row = Math.floor((pixelY - TOOLBAR_HEIGHT) / this.cellHeight);
        return { row, col };
    }

    getPixelCenter(row, col) {
        return {
            x: col * this.cellWidth + this.cellWidth / 2,
            y: TOOLBAR_HEIGHT + row * this.cellHeight + this.cellHeight / 2
        };
    }

    getPlants() {
        const plants = [];
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (this.grid[row][col]) {
                    plants.push(this.grid[row][col]);
                }
            }
        }
        return plants;
    }

    clearDeadPlants() {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (this.grid[row][col] && this.grid[row][col].isDead) {
                    this.grid[row][col] = null;
                }
            }
        }
    }

    draw(ctx) {
        this.drawBackground(ctx);
        this.drawGrid(ctx);
    }

    drawBackground(ctx) {
        ctx.fillStyle = COLORS.LAWN_GREEN;
        ctx.fillRect(0, TOOLBAR_HEIGHT, this.cols * this.cellWidth, this.rows * this.cellHeight);

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const x = col * this.cellWidth;
                const y = TOOLBAR_HEIGHT + row * this.cellHeight;

                if (col < PLANTING_ZONE_COLS) {
                    ctx.fillStyle = (row + col) % 2 === 0 ? '#7ec850' : '#75b848';
                    ctx.fillRect(x, y, this.cellWidth, this.cellHeight);
                } else {
                    ctx.fillStyle = (row + col) % 2 === 0 ? '#3d3d3d' : '#454545';
                    ctx.fillRect(x, y, this.cellWidth, this.cellHeight);
                }
            }
        }

        ctx.fillStyle = COLORS.ZOMBIE_ZONE;
        ctx.fillRect(
            PLANTING_ZONE_COLS * this.cellWidth,
            TOOLBAR_HEIGHT,
            (this.cols - PLANTING_ZONE_COLS) * this.cellWidth,
            this.rows * this.cellHeight
        );
    }

    drawGrid(ctx) {
        ctx.strokeStyle = COLORS.GRID_LINE;
        ctx.lineWidth = 1;

        for (let row = 0; row <= this.rows; row++) {
            const y = TOOLBAR_HEIGHT + row * this.cellHeight;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(this.cols * this.cellWidth, y);
            ctx.stroke();
        }

        for (let col = 0; col <= this.cols; col++) {
            const x = col * this.cellWidth;
            ctx.beginPath();
            ctx.moveTo(x, TOOLBAR_HEIGHT);
            ctx.lineTo(x, TOOLBAR_HEIGHT + this.rows * this.cellHeight);
            ctx.stroke();
        }

        ctx.strokeStyle = '#2d5a1e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(PLANTING_ZONE_COLS * this.cellWidth, TOOLBAR_HEIGHT);
        ctx.lineTo(PLANTING_ZONE_COLS * this.cellWidth, TOOLBAR_HEIGHT + this.rows * this.cellHeight);
        ctx.stroke();
    }

    reset() {
        this.initGrid();
    }
}
