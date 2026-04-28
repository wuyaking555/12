import { Game } from './core/Game.js';

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('game-canvas');
    if (!canvas) {
        console.error('Canvas element not found');
        return;
    }

    const game = new Game(canvas);

    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', () => {
            const isMuted = game.audioManager.toggleMute();
            soundToggle.classList.toggle('muted', isMuted);
            soundToggle.textContent = isMuted ? '🔇' : '🔊';
        });
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (game.state === 'playing' || game.state === 'paused') {
                game.togglePause();
            }
        }

        if (e.key === ' ' || e.key === '1') {
            const plantTypes = ['sunflower', 'peashooter', 'wallnut', 'snowpea', 'cherrybomb', 'repeater'];
            if (game.state === 'playing') {
                const index = parseInt(e.key === ' ' ? '0' : e.key) - 1;
                if (index >= 0 && index < 6) {
                    game.selectedPlantType = plantTypes[index];
                    game.ui.selectCard(index);
                }
            }
        }
    });

    canvas.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        game.selectedPlantType = null;
        game.ui.deselectAllCards();
    });

    game.start();

    console.log('Plant vs Zombies game initialized');
});
