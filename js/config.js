'use strict'

//game settings
const CONFIG = Object.freeze({
  COLS: 10,
  ROWS: 20,
  MIN_CELL: 16,
  PREVIEW_CELL: 24,
  START_SPEED: 1000,
  MIN_SPEED: 100,
  SPEED_FACTOR: 0.85,
  LINES_PER_LEVEL: 10,
  LINE_SCORES: [0, 100, 300, 500, 800],
  SOFT_DROP_SCORE: 1,
  HARD_DROP_SCORE: 2,
  CLEAR_ANIMATION: 320,
  BLINK_INTERVAL: 80,
  SOUND_VOLUME: 0.5,
})

const SHAPES = Object.freeze({
  I: [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ],
  O: [
    [1, 1],
    [1, 1],
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0],
  ],
})

const COLORS = Object.freeze({ //4
  I: '#00f0f0',
  J: '#0000f0',
  L: '#f0a000',
  O: '#f0f000',
  T: '#a000f0',
  S: '#00f000',
  Z: '#f00000',
})

const WALL_KICKS = Object.freeze([
  [0, 0], [-1, 0], [1, 0], [0, -1], [-2, 0], [2, 0],
])