export class GameLoop {
    constructor(callback) {
        this.callback = callback;
        this.lastTime = 0;
        this.deltaTime = 0;
        this.isRunning = false;
        this.frameId = null;
        this.fps = 60;
        this.frameInterval = 1000 / this.fps;
        this.accumulator = 0;
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = performance.now();
        this.accumulator = 0;
        this.loop();
    }

    stop() {
        this.isRunning = false;
        if (this.frameId) {
            cancelAnimationFrame(this.frameId);
            this.frameId = null;
        }
    }

    loop() {
        if (!this.isRunning) return;

        const currentTime = performance.now();
        this.deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        this.accumulator += this.deltaTime;

        while (this.accumulator >= this.frameInterval) {
            this.callback(this.frameInterval);
            this.accumulator -= this.frameInterval;
        }

        this.frameId = requestAnimationFrame(() => this.loop());
    }

    getFPS() {
        return this.fps;
    }

    setFPS(fps) {
        this.fps = fps;
        this.frameInterval = 1000 / this.fps;
    }
}
