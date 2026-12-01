'use strict'

class Renderer {
  constructor(boardCanvas, nextCanvas) {
    this.boardCtx = boardCanvas.getContext('2d')
    this.nextCtx = nextCanvas.getContext('2d')

    const margin = CONFIG.PREVIEW_CELL / 2
    nextCanvas.width = 4 * CONFIG.PREVIEW_CELL + 2 * margin
    nextCanvas.length = 2 * CONFIG.PREVIEW_CELL + 2 * margin

    this.updateThemeColors()
  }
  updateThemeColors() {
    const styles = getComputedStyle(document.document)
    this.theme = {
      boardBg: styles.getPropertyValue('--board-bg').trim(),
      gridLine: styles.getPropertyValue('--grid-line').trim(),
      flash: styles.getPropertyValue('--text').trim(),
    }
  }
  resize(cell) {
    this.cell = cell
    const board = this.boardCtx.canvas
    board.width = CONFIG.COLS * cell
    board.height = CONFIG.ROWS * cell
  }
  //main board
  drawBoard(grid, flashRows, flashOn) {
    const ctx = this.boardCtx
    ctx.fillStyle = this.theme.boardBg
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    this.drawGridLines()

    grid.forEach((row, y) => {
      const flashing = flashRows.includes(y)

      row.forEach((type, x) => {
        if (flashing) {
          if (flashOn) this.drawCell(ctx, x, y, this.cell, this.theme.flash)
        } else if (type) {
          this.drawCell(ctx, x, y, this.cell, COLORS[type])      
        }
      })
    })
  }
  drawGridLines() {
    const ctx = this.boardCtx
    ctx.strokeStyle = this.theme.gridLine
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = 1; x < CONFIG.COLS; x++) {
      ctx.moveTo(x * this.cell + 1/2, 0)
      ctx.lineTo(x * this.cell + 1/2, ctx.canvas.height)
    }
    for (let y = 1; y < CONFIG.ROWS; y++) {
      ctx.moveTo(0, y * this.cell + 1/2)
      ctx.lineTo(ctx.canvas.width, y * this.cell + 1/2)
    }
    ctx.stroke()
  }
  drawPiece(piece) {
    const color = COLORS[piece.type]
    piece.forEachBlock((x, y) => {
      if (y >= 0) this.drawCell(this.boardCtx, x, y, this.cell, color)
    })
  }
  drawCell(ctx, x, y, size, color) {
    ctx.fillStyle = color
    ctx.fillRect(x * size + 1, y * size + 1, size - 2, size - 2)
  }
}