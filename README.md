# Tetris

A Tetris game written in plain JavaScript, with no libraries or frameworks.
The board is drawn on a `<canvas>`, and the page has a light and a dark theme.

**Play online:** https://shelleous.github.io/tetris/

## How to run

Open `index.html` in a browser.

## Controls

| Key     | Action        |
|---------|---------------|
| A       | move left     |
| D       | move right    |
| W       | rotate        |
| S       | move down     |
| Space   | drop          |
| P / Esc | pause         |
| M       | sound on/off  |
| Enter   | start         |

## Features

- 7 pieces, each with its own color
- Rotation with wall kicks: a piece next to a wall shifts away from it so it can still rotate
- Ghost piece: an outline that shows where the piece will land
- Next piece preview
- Full lines blink before they disappear
- Levels: every 10 lines the game gets faster
- Light and dark theme, the choice is saved in the browser
- Sound effects
- Pause

## Project structure

```
tetris/
├── index.html        page markup, connects the styles and scripts
├── css/
│   └── style.css     layout and theme colors
├── assets/
│   └── sounds/       sound effects (.wav)
└── js/
    ├── config.js     settings, piece shapes and colors
    ├── piece.js      Piece: one piece and its rotation
    ├── bag.js        PieceBag: random order of pieces
    ├── board.js      Board: the grid, collisions, removing lines
    ├── sound.js      SoundManager: sound effects
    ├── theme.js      ThemeManager: light and dark theme
    ├── renderer.js   Renderer: all drawing on the canvas
    ├── ui.js         UI: score and messages
    ├── input.js      InputHandler: keyboard controls
    ├── game.js       Game: game rules and the game loop
    └── main.js       entry point: creates the objects and connects them
```

Each class has one job. For example, `Board` does not draw anything, and `Renderer` does not know the game rules.

## How it works

**Board.** The board is a two-dimensional array `grid[row][column]`, 20 rows by 10 columns.
An empty cell holds `null`, a filled cell holds the letter of the piece.

**Pieces and rotation.** Each piece is a square matrix of 0s and 1s.
To rotate it 90° clockwise, the element `[y][x]` moves to `[x][size - 1 - y]`.

**Collisions.** `Board.isValid()` checks every block of the piece: it must stay inside the board
and must not land on a filled cell. The same check is used for moving, rotating and falling.

**Removing lines.** `findFullRows()` finds the full rows. They blink for 320 ms,
then `removeRows()` removes them and adds empty rows on top.

**Random pieces.** All 7 pieces go into a "bag" in random order (Fisher–Yates shuffle)
and come out one by one. When the bag is empty, it is refilled.

**Game loop.** `requestAnimationFrame` calls `Game.loop()` about 60 times per second.
The loop adds up the elapsed time, and when it reaches the fall interval, the piece moves down one cell.
The interval is `800 × 0.85^(level − 1)` ms, but not less than 100 ms.

**Themes.** The colors of each theme are CSS variables. `ThemeManager` switches the `data-theme`
attribute on `<html>` and saves the choice in `localStorage`.

## Scoring

| Lines at once | Points        |
|---------------|---------------|
| 1             | 100 × level   |
| 2             | 300 × level   |
| 3             | 500 × level   |
| 4             | 800 × level   |

Plus 1 point for each cell of soft drop (S) and 2 points for each cell of hard drop (Space).
