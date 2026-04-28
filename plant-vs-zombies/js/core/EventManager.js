export class EventManager {
    constructor() {
        this.listeners = {};
        this.canvas = null;
    }

    setCanvas(canvas) {
        this.canvas = canvas;
    }

    on(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    }

    off(event, callback) {
        if (!this.listeners[event]) return;
        const index = this.listeners[event].indexOf(callback);
        if (index > -1) {
            this.listeners[event].splice(index, 1);
        }
    }

    emit(event, data) {
        if (!this.listeners[event]) return;
        this.listeners[event].forEach(callback => callback(data));
    }

    bindEvents() {
        if (!this.canvas) return;

        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));

        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        document.addEventListener('keyup', (e) => this.handleKeyUp(e));
    }

    unbindEvents() {
        if (!this.canvas) return;

        this.canvas.removeEventListener('click', (e) => this.handleClick(e));
        this.canvas.removeEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.removeEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.removeEventListener('mouseup', (e) => this.handleMouseUp(e));

        document.removeEventListener('keydown', (e) => this.handleKeyDown(e));
        document.removeEventListener('keyup', (e) => this.handleKeyUp(e));
    }

    getMousePosition(e) {
        if (!this.canvas) return { x: 0, y: 0 };

        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;

        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    }

    handleClick(e) {
        const pos = this.getMousePosition(e);
        this.emit('click', pos);
    }

    handleMouseMove(e) {
        const pos = this.getMousePosition(e);
        this.emit('mousemove', pos);
    }

    handleMouseDown(e) {
        const pos = this.getMousePosition(e);
        this.emit('mousedown', pos);
    }

    handleMouseUp(e) {
        const pos = this.getMousePosition(e);
        this.emit('mouseup', pos);
    }

    handleKeyDown(e) {
        this.emit('keydown', e);
    }

    handleKeyUp(e) {
        this.emit('keyup', e);
    }
}
