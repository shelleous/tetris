'use strict'

document.addEventListener('DOMContentLoaded', () => {
  const renderer = new Renderer(
    document.getElementById('board-canvas'),
    document.getElementById('next-canvas')
  )
  renderer.resize(30)

  const board = new Board(CONFIG.COLS, CONFIG.ROWS)
  board.grid[19][0] = 'I'
  board.grid[19][1] = 'Z'
  board.grid[18][0] = 'O'
  renderer.drawBoard(board.grid, [], false)

  const piece = new Piece('T')
  renderer.drawPiece(piece)
  const ui = new UI()
  ui.onStartClick(() => ui.hideOverlay())
  ui.showStart
})
