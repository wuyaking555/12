export const GRID_ROWS = 5;
export const GRID_COLS = 9;
export const CELL_WIDTH = 80;
export const CELL_HEIGHT = 80;
export const TOOLBAR_HEIGHT = 80;
export const SEED_PANEL_HEIGHT = 120;
export const LAWN_WIDTH = GRID_COLS * CELL_WIDTH;
export const LAWN_HEIGHT = GRID_ROWS * CELL_HEIGHT;
export const GAME_WIDTH = LAWN_WIDTH;
export const GAME_HEIGHT = TOOLBAR_HEIGHT + LAWN_HEIGHT + SEED_PANEL_HEIGHT;
export const PLANTING_ZONE_COLS = 4;

export const PLANT_TYPES = {
    SUNFLOWER: 'sunflower',
    PEASHOOTER: 'peashooter',
    WALLNUT: 'wallnut',
    SNOWPEA: 'snowpea',
    CHERRYBOMB: 'cherrybomb',
    REPEATER: 'repeater'
};

export const ZOMBIE_TYPES = {
    BASIC: 'basic',
    CONE: 'cone',
    BUCKET: 'bucket',
    FLAG: 'flag',
    FOOTBALL: 'football'
};

export const PROJECTILE_TYPES = {
    PEA: 'pea',
    SNOWPEA: 'snowpea'
};

export const PLANT_CONFIG = {
    [PLANT_TYPES.SUNFLOWER]: {
        cost: 50,
        health: 100,
        cooldown: 7500,
        sunProductionInterval: 6000,
        sunProductionAmount: 75
    },
    [PLANT_TYPES.PEASHOOTER]: {
        cost: 100,
        health: 100,
        cooldown: 5000,
        attackInterval: 1500,
        damage: 20
    },
    [PLANT_TYPES.WALLNUT]: {
        cost: 50,
        health: 400,
        cooldown: 30000
    },
    [PLANT_TYPES.SNOWPEA]: {
        cost: 175,
        health: 100,
        cooldown: 7500,
        attackInterval: 1500,
        damage: 20
    },
    [PLANT_TYPES.CHERRYBOMB]: {
        cost: 150,
        health: 100,
        cooldown: 50000,
        explosionRadius: 1,
        explosionDamage: 100
    },
    [PLANT_TYPES.REPEATER]: {
        cost: 200,
        health: 100,
        cooldown: 5000,
        attackInterval: 750,
        damage: 20
    }
};

export const ZOMBIE_CONFIG = {
    [ZOMBIE_TYPES.BASIC]: {
        health: 100,
        speed: 0.3,
        attack: 10
    },
    [ZOMBIE_TYPES.CONE]: {
        health: 200,
        speed: 0.35,
        attack: 10,
        accessoryHealth: 100
    },
    [ZOMBIE_TYPES.BUCKET]: {
        health: 400,
        speed: 0.25,
        attack: 10,
        accessoryHealth: 300
    },
    [ZOMBIE_TYPES.FLAG]: {
        health: 100,
        speed: 0.5,
        attack: 10
    },
    [ZOMBIE_TYPES.FOOTBALL]: {
        health: 500,
        speed: 0.5,
        attack: 15
    }
};

export const PROJECTILE_CONFIG = {
    [PROJECTILE_TYPES.PEA]: {
        speed: 5,
        damage: 20
    },
    [PROJECTILE_TYPES.SNOWPEA]: {
        speed: 5,
        damage: 20,
        slowDuration: 2000,
        slowFactor: 0.5
    }
};

export const GAME_STATES = {
    MENU: 'menu',
    PLAYING: 'playing',
    PAUSED: 'paused',
    VICTORY: 'victory',
    DEFEAT: 'defeat'
};

export const SUN_CONFIG = {
    INITIAL_AMOUNT: 250,
    DROP_INTERVAL: 8000,
    SUNFLOWER_INTERVAL: 6000,
    LIFETIME: 12000,
    VALUE: 35,
    FALL_SPEED: 0.5
};

export const WAVE_CONFIG = {
    TOTAL_WAVES: 10,
    PREPARATION_TIME: 25000,
    SPAWN_INTERVAL: 5000
};

export const COLORS = {
    LAWN_GREEN: '#4a7c23',
    DARK_LAWN: '#3d6b1e',
    GRID_LINE: '#3a5f1a',
    PLANTING_ZONE: '#7ec850',
    ZOMBIE_ZONE: '#2d1f1f',
    TOOLBAR_BG: '#b8c4a8',
    SEED_PANEL_BG: '#d1d8b8',
    SUN_BG: '#ffd733',
    CARD_BORDER: '#8b7355',
    CARD_BORDER_SELECTED: '#ffcc00',
    CARD_BORDER_DISABLED: '#888888'
};

export const ANIMATION = {
    SHAKE_DURATION: 300,
    SLOW_DURATION: 2000,
    SLOW_FACTOR: 0.5,
    DEATH_FADE_DURATION: 1000,
    EXPLOSION_DURATION: 500
};

export const AUDIO = {
    BGM_VOLUME: 0.3,
    SFX_VOLUME: 0.5
};
