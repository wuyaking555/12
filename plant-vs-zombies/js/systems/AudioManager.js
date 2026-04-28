import { AUDIO } from '../utils/Constants.js';

export class AudioManager {
    constructor() {
        this.audioContext = null;
        this.masterVolume = AUDIO.SFX_VOLUME;
        this.bgmVolume = AUDIO.BGM_VOLUME;
        this.sfxVolume = AUDIO.SFX_VOLUME;
        this.isMuted = false;
        this.bgmGain = null;
        this.sfxGain = null;
        this.currentBgm = null;
        this.buffers = {};
        this.supported = true;

        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.bgmGain = this.audioContext.createGain();
            this.sfxGain = this.audioContext.createGain();
            this.bgmGain.connect(this.audioContext.destination);
            this.sfxGain.connect(this.audioContext.destination);
            this.setBgmVolume(this.bgmVolume);
            this.setSfxVolume(this.sfxVolume);
        } catch (e) {
            this.supported = false;
            console.warn('Web Audio API not supported');
        }
    }

    async init() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            await this.audioContext.resume();
        }
    }

    setMasterVolume(volume) {
        this.masterVolume = Math.max(0, Math.min(1, volume));
        if (this.bgmGain) this.bgmGain.gain.value = this.bgmVolume * this.masterVolume;
        if (this.sfxGain) this.sfxGain.gain.value = this.sfxVolume * this.masterVolume;
    }

    setBgmVolume(volume) {
        this.bgmVolume = Math.max(0, Math.min(1, volume));
        if (this.bgmGain) this.bgmGain.gain.value = this.bgmVolume * this.masterVolume;
    }

    setSfxVolume(volume) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
        if (this.sfxGain) this.sfxGain.gain.value = this.sfxVolume * this.masterVolume;
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.bgmGain) this.bgmGain.gain.value = this.isMuted ? 0 : this.bgmVolume * this.masterVolume;
        if (this.sfxGain) this.sfxGain.gain.value = this.isMuted ? 0 : this.sfxVolume * this.masterVolume;
        return this.isMuted;
    }

    playSound(soundName, options = {}) {
        if (!this.supported || this.isMuted) return;

        const { volume = 1, loop = false, pan = 0 } = options;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        const panner = this.audioContext.createStereoPanner();
        panner.pan.value = pan;

        oscillator.connect(gainNode);
        gainNode.connect(panner);
        panner.connect(this.sfxGain);

        gainNode.gain.value = volume;

        const sounds = {
            shoot: { type: 'square', freq: 400, duration: 0.05 },
            hit: { type: 'sawtooth', freq: 200, duration: 0.08 },
            collect: { type: 'sine', freq: 800, duration: 0.15 },
            sunProduced: { type: 'sine', freq: 600, duration: 0.2 },
            plant: { type: 'triangle', freq: 300, duration: 0.15 },
            zombieDeath: { type: 'sawtooth', freq: 150, duration: 0.3 },
            zombieEat: { type: 'square', freq: 100, duration: 0.1 },
            cherryBomb: { type: 'sawtooth', freq: 100, duration: 0.5 },
            gameOver: { type: 'sawtooth', freq: 200, duration: 1 },
            victory: { type: 'sine', freq: 523, duration: 0.5 },
            waveStart: { type: 'square', freq: 350, duration: 0.3 }
        };

        const sound = sounds[soundName] || sounds.hit;

        oscillator.type = sound.type;
        oscillator.frequency.setValueAtTime(sound.freq, this.audioContext.currentTime);

        if (loop) {
            oscillator.loop = true;
        }

        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + sound.duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + sound.duration);
    }

    playBGM(bgmName = 'game') {
        if (!this.supported || this.isMuted) return;

        if (this.currentBgm) {
            this.currentBgm.stop();
            this.currentBgm = null;
        }

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(130, this.audioContext.currentTime);

        gainNode.gain.value = this.bgmVolume * this.masterVolume;

        oscillator.connect(gainNode);
        gainNode.connect(this.bgmGain);

        const lfo = this.audioContext.createOscillator();
        lfo.frequency.value = 0.5;
        const lfoGain = this.audioContext.createGain();
        lfoGain.gain.value = 10;
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);

        oscillator.start();
        lfo.start();

        this.currentBgm = {
            stop: () => {
                oscillator.stop();
                lfo.stop();
            }
        };
    }

    stopBGM() {
        if (this.currentBgm) {
            this.currentBgm.stop();
            this.currentBgm = null;
        }
    }

    playShootSound() {
        this.playSound('shoot');
    }

    playHitSound() {
        this.playSound('hit');
    }

    playCollectSound() {
        this.playSound('collect');
    }

    playPlantSound() {
        this.playSound('plant');
    }

    playZombieDeathSound() {
        this.playSound('zombieDeath');
    }

    playZombieEatSound() {
        this.playSound('zombieEat');
    }

    playCherryBombSound() {
        this.playSound('cherryBomb');
    }

    playVictorySound() {
        this.playSound('victory');
        setTimeout(() => this.playSound('victory'), 200);
        setTimeout(() => this.playSound('victory'), 400);
    }

    playGameOverSound() {
        this.playSound('gameOver');
    }

    playWaveStartSound() {
        this.playSound('waveStart');
    }
}
