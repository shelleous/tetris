
class Renderer {
  constructor(boardCanvas, nextCanvas) {
    this.boardCtx = boardCanvas.getContext('2d')
    this.nextCtx = nextCanvas.getContext('2d')

    const margin = CONFIG.PREVIEW_CELL / 2
    nextCanvas.width = 4 * CONFIG.PREVIEW_CELL + 2 * margin
    nextCanvas.height = 2 * CONFIG.PREVIEW_CELL + 2 * margin

    this.updateThemeColors()
  }
  updateThemeColors() {
    const styles = getComputedStyle(document.documentElement)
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
  render(state) {
    this.drawBoard(state.grid, state.flashRows, state.flashOn)

    if (state.piece) {
      this.drawGhost(state.piece, state.ghostDistance)
      this.drawPiece(state.piece)
    }
    this.drawNext(state.nextType)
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
  drawGhost(piece, distance) {
    if (distance <= 0) return

    const ctx = this.boardCtx
    ctx.strokeStyle = COLORS[piece.type]
    ctx.lineWidth = 2
    ctx.globalAlpha = 0.5

    piece.forEachBlock((x, y) => {
      const ghostY = y + distance
      if (ghostY >= 0) {
        ctx.strokeRect(x * this.cell + 3, ghostY * this.cell + 3, this.cell - 6, this.cell - 6)
      }
    })
    ctx.globalAlpha = 1
  }
  drawCell(ctx, x, y, size, color) {
    ctx.fillStyle = color
    ctx.fillRect(x * size + 1, y * size + 1, size - 2, size - 2)
  }
  drawNext(type) {
    const ctx = this.nextCtx
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    if (!type) return

    const matrix = SHAPES[type]
    const rows = matrix.filter(row => row.includes(1))
    const usedCols = matrix[0]
        .map((_, x) => x)
        .filter(x => matrix.some(row => row[x]))
    const firstCol = usedCols[0]

    const size = CONFIG.PREVIEW_CELL
    const width = usedCols.length * size
    const height = rows.length * size
    const offsetX = (ctx.canvas.width - width) / 2
    const offsetY = (ctx.canvas.height - height) / 2

    ctx.save()
    ctx.translate(offsetX, offsetY)
    rows.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value) this.drawCell(ctx, x - firstCol, y, size, COLORS[type])
        })
    });
    ctx.restore()
  }
}