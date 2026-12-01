'use strict'

class Board { 
  constructor(cols, rows) {
    this.cols = cols
    this.rows = rows
    this.reset()
  }
  reset() {
    this.grid = Array.from({length: this.rows}, () => this.createEmptyRow())
  }
  createEmptyRow() {
    return new Array(this.cols).fill(null)
  }
  isValid(piece, dx = 0, dy = 0, matrix = piece.matrix) {
    for(let row = 0; row < matrix.length; row++) {
      for(let col = 0; col < matrix[row].length; col++) {
        if(!matrix[row][col]) continue

        const x = piece.x + col + dx
        const y = piece.y + row + dy

        if(x < 0 || x >= this.cols || y >= this.rows) return false

        if(y >= 0 && this.grid[y][x] !== null) return false
      }
    }
    return true
  }
  dropDistance(piece) {
    let distance = 0
    while(this.isValid(piece, 0, distance + 1)) {
      distance++
    }
    return distance
  }
  lock(piece) {
    let fitsInside = true
    piece.forEachBlock((x, y) => {
      if(y < 0) {
        fitsInside = false
      } else {
        this.grid[y][x] = piece.type
      }
    })
    return fitsInside
  }
  findFullRows() {
    const full = []
    this.grid.forEach((row, y) => {
      if(row.every(cell => cell != null)) full.push(y)
    })
  return full
  }
  removeRows(rowsToRemove) {
    this.grid = this.grid.filter((row, y) => !rowsToRemove.includes(y))
    while(this.grid.length < this.rows) {
      this.grid.unshift(this.createEmptyRow())
    }
  }
}