'use strict'

class Piece {
  constructor(type) {
    this.type = type
    this.matrix = SHAPES[type]
    this.x = Math.floor((CONFIG.COLS - this.matrix[0].length) / 2)
    this.y = type === 'I' ? -1 : 0
  }

static rotate(matrix) {
  const size = matrix.length
  const result = Array.from({ length: size }, () => Array(size).fill(0))
  
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      result[x][size - 1 - y] = matrix[y][x]
    }
  }
  return result
}

  forEachBlock(callback) {
    this.matrix.forEach((row, rowIndex) => {
      row.forEach((value, colIndex) => {
        if (value) {
          callback(this.x + colIndex, this.y + rowIndex)
        }
      })
    })
  }
}