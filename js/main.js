'use strict'

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('board-canvas')
  canvas.width = CONFIG.COLS * 30
  canvas.height = CONFIG.ROWS * 30

  const ctx = canvas.getContext('2d')
  ctx.fillstyle = COLORS.T
  ctx.fillRect(0, 0, 30, 30)
})